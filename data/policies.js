import { PAY } from "../lib/pay";

// Shop policies for orders placed on this website. The returns policy differs from the Etsy shop's, which is set on Etsy.
// Each section: [heading, paragraph or list of paragraphs].
export const POLICIES_UPDATED = "31 December 2026";

// Names only the gateways that are switched on.
const GATEWAYS = PAY.paypal ? "Razorpay or PayPal" : "Razorpay";

export const POLICIES = {
  shipping: {
    title: "Shipping policy",
    intro: "Every piece is shipped from India with free shipping worldwide. Import duties are included on orders to the United States.",
    sections: [
      ["Cost", "Shipping is free to every country we ship to. The price you see is the price you pay us; there is nothing added at checkout."],
      [
        "When your order ships",
        [
          "Pieces marked “ready to dispatch”, such as our pashmina shawls, ship within 1–2 business days.",
          "Other pieces ship within the dispatch time shown on their Etsy listing. We will email you within one business day of your order to confirm when it will ship.",
        ],
      ],
      ["Delivery", "We ship by tracked international courier. You will receive the tracking number by email as soon as your order ships. Delivery usually takes 1–3 weeks after dispatch, depending on the destination and customs."],
      [
        "Customs, duties and taxes",
        [
          "Orders to the United States: we ship Delivered Duty Paid (DDP). US import duties and customs fees are included in the price and we pay them for you, so there is nothing more to pay on delivery. If a courier ever asks you for import duty on a US order, contact us before paying and we will sort it out.",
          "Orders to all other countries: import duties, taxes and customs charges, if your country applies any, are not included in the price and are paid by the buyer to the courier or customs on delivery.",
          "Trade and bulk orders: duties are agreed in your quote.",
        ],
      ],
      ["Address", "Please check your shipping address at checkout. If you need to change it, contact us before the order ships."],
    ],
  },
  returns: {
    title: "Returns & refunds policy",
    intro: "We accept returns only for items that arrive damaged or do not match their product page.",
    sections: [
      ["When we accept returns", "We accept a return only if your item arrives damaged, or does not match the photos and description on its product page. We do not accept returns for any other reason, including a change of mind."],
      ["How to tell us", "Message us within 14 days of delivery with clear photos of the problem. We will check them and send you the return address."],
      ["Condition", "Items must be unused and sent back as you received them."],
      ["Return postage", "The buyer pays the return postage."],
      ["Refunds", "Once we receive and check the item, we refund the full price you paid to your original payment method within 7 business days."],
      ["Handmade variations", "Small differences in stitching, shade and size are part of handmade work and are not a reason for return."],
      ["Cancellations", "You can cancel your order for a full refund at any time before it ships. Once it has shipped, please use the return process above."],
      ["Custom orders", "Pieces made to your own size, colours or design can't be returned unless they arrive damaged or differ from what we agreed."],
      ["Your legal rights", "If the law in your country gives you further rights, those still apply."],
    ],
  },
  terms: {
    title: "Terms & conditions",
    intro: "These terms apply when you buy from threadanddesignart.com. Purchases made on Etsy follow Etsy's terms.",
    sections: [
      ["Who we are", "Thread and Design Art is the retail business of the Anand family, whose company Anand Creations has made and exported handmade Kashmiri textiles since 1998. The website is run by JAGS, a sole proprietorship owned by Sahibpreet Singh Anand, at O-2 LGF, Chittaranjan Park, New Delhi 110019, India."],
      ["Products", "Every piece is handmade, and most are one of a kind. Colours can look slightly different on different screens, and small variations in stitching are part of handmade work. Sizes are approximate."],
      ["Prices and currency", "Our prices are set in Indian rupees. Prices in other currencies are converted at the current exchange rate, and you are charged the amount shown on the payment button at checkout. Your bank may add its own foreign-transaction fee."],
      ["Payment", `Payments on this website are processed securely by ${GATEWAYS}. We never see or store your full card details.`],
      ["Availability", "Because most pieces are one of a kind and are also listed on our Etsy shop, a piece can occasionally sell elsewhere at the same moment. If that happens, we will contact you straight away and either offer a similar piece made to order or refund you in full."],
      ["Shipping and returns", "See our shipping policy and returns & refunds policy."],
      ["Questions and complaints", "Customer care and grievance officer: Sahibpreet Singh Anand, proprietor. Email threadanddesignart@gmail.com or WhatsApp +91 97975 55005. We acknowledge every complaint within 48 hours and aim to resolve it within one month."],
      ["Law", "These terms are governed by the laws of India."],
    ],
  },
  privacy: {
    title: "Privacy policy",
    intro: "This explains what we collect when you use this website or comment on our Facebook Page, and what we do with it.",
    sections: [
      ["What we collect", `When you place an order we collect your name, email address, phone number and shipping address. Payment details are entered with ${GATEWAYS}, not on our site. When you ask for a trade or bulk quote we collect the contact details, order details and any photo you send with the form.`],
      ["How we use it", `We use your details only to process, ship and support your order, and to reply when you contact us or ask for a quote. We share your shipping details with the courier, and your payment details are handled by ${GATEWAYS} under its own privacy policy.`],
      ["What we don't do", "We do not sell your personal information, and we do not send marketing emails unless you ask us to."],
      ["Stored in your browser", "The site remembers your saved pieces and your chosen currency in your own browser. Your approximate country is used only to show prices in your currency."],
      ["Facebook comments", "When you comment on our Facebook Page, we may store your name and comment in our own private tool for up to 90 days, so that we can reply. We may use an AI service to help draft a reply. A person reads every reply before it is sent. You can ask us to delete your comment from our records by emailing us."],
      ["Your choices", "You can ask us to see, correct or delete the information we hold about you by emailing us."],
    ],
  },
};
