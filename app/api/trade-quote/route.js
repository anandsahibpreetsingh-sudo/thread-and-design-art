// Emails a trade / bulk quote request to the shop (uses the same Resend settings as order emails).
import { cleanRequest } from "../../../lib/trade";
import { guard, readJson, overLimit, PHOTO_BODY } from "../../../lib/guard";
import { byId } from "../../catalog";
import { SITE_URL } from "../../seo";

export const dynamic = "force-dynamic";

const MAX_PHOTO = 3 * 1024 * 1024;
const fail = (error, status) => Response.json({ error }, { status });

async function send(key, mail) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(mail),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

export async function POST(req) {
  const refused = guard(req, "trade-quote", 6, 30);
  if (refused) return refused;
  const body = await readJson(req, PHOTO_BODY);
  if (!body) return fail("Please try again.", 400);
  // Hidden field that only bots fill in.
  if (body.website) return Response.json({ ok: true });

  const { request: r, error } = cleanRequest(body);
  if (error) return fail(error, 400);

  let photo = null;
  if (body.photo) {
    photo = Buffer.from(String(body.photo), "base64");
    const isJpeg = photo[0] === 0xff && photo[1] === 0xd8 && photo[2] === 0xff;
    if (!isJpeg || photo.length > MAX_PHOTO) return fail("That photo could not be used. Please try another, or send without it.", 400);
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("trade quote not sent: RESEND_API_KEY is not set");
    return fail("SEND_FAILED", 503);
  }

  const item = byId[r.piece];
  const from = process.env.ORDER_EMAIL_FROM || "Thread and Design Art <onboarding@resend.dev>";
  const shop = process.env.ORDER_EMAIL_TO || "threadanddesignart@gmail.com";
  const text = [
    "New trade / bulk quote request from the website",
    "",
    `Name: ${r.name}`,
    `Email: ${r.email}`,
    r.phone ? `Phone / WhatsApp: ${r.phone}` : null,
    `Country: ${r.country}`,
    `Business: ${r.business}`,
    "",
    item && `Piece they were looking at: ${item.pageTitle}\n${SITE_URL}/product/${item.id}`,
    `Products: ${r.products.join(", ")}`,
    `Total pieces: ${r.quantity}`,
    r.sizes ? `Sizes: ${r.sizes}` : null,
    r.date ? `Needed by: ${r.date}` : null,
    r.message ? `\nMessage:\n${r.message}` : null,
    photo && "\nA reference photo is attached.",
    "",
    "Reply to this email to answer the buyer directly.",
  ].filter((l) => typeof l === "string").join("\n");

  try {
    await send(key, {
      from,
      to: [shop],
      reply_to: r.email,
      subject: `Quote request: ${r.quantity} pieces, ${r.country} (${r.name})`.slice(0, 200),
      text,
      ...(photo ? { attachments: [{ filename: "reference.jpg", content: photo.toString("base64") }] } : {}),
    });
  } catch (e) {
    console.error("trade quote email failed", e);
    return fail("SEND_FAILED", 502);
  }

  // The acknowledgement needs a verified sender (ORDER_EMAIL_FROM). It repeats nothing typed into the
  // form, so the form can't be used to send someone else a message.
  // Twice a day at most to one address, so it can't be used to fill a stranger's inbox.
  if (process.env.ORDER_EMAIL_FROM && !overLimit("trade-ack", r.email.toLowerCase(), 2, 1440)) {
    try {
      await send(key, {
        from,
        to: [r.email],
        reply_to: shop,
        subject: "We have your quote request | Thread and Design Art",
        text: [
          "Hello,",
          "",
          "Thank you for asking us for a quote. Your request has reached us, and we will reply within 1-2 working days.",
          "",
          "If you would like to add sizes, colours or photos, just reply to this email.",
          "",
          "Sahib Anand",
          "Thread and Design Art",
          SITE_URL,
        ].join("\n"),
      });
    } catch (e) {
      console.error("trade quote acknowledgement failed", e);
    }
  }
  return Response.json({ ok: true });
}
