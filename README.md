# Thread and Design Art storefront

The shop website. Visitors buy here (Razorpay, PayPal once its keys are added) or on Etsy.

## Run locally
    npm install
    npm run dev        # http://localhost:3000

## Deploy (Vercel)
1. Create a GitHub repo and push this folder.
2. On vercel.com choose "Add New > Project", import the repo, click Deploy (no settings needed).
3. Project > Settings > Domains: add your own domain.

## Edit products
See `docs/adding-listings.md`.

## Payments (PayPal and Razorpay)
Checkout is built in but stays off until the keys are added. Without keys, buyers use the Etsy button.

In Vercel: Project > Settings > Environment Variables, add these, then Deployments > Redeploy.

| Name | Where to find it |
|---|---|
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` | developer.paypal.com > Apps & Credentials (Live) > your app > Client ID |
| `PAYPAL_CLIENT_SECRET` | same app > Secret |
| `PAYPAL_ENV` | `live` (or `sandbox` while testing with sandbox keys) |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Razorpay Dashboard > Account & Settings > API Keys (starts `rzp_live_`) |
| `RAZORPAY_KEY_SECRET` | shown once when you generate the key |
| `NEXT_PUBLIC_RAZORPAY_INTERNATIONAL` (optional) | set to `1` only after Razorpay approves international cards; until then only buyers in India see Razorpay |
| `RESEND_API_KEY` (optional) | resend.com, to get an order email with the shipping address. The Trade & bulk orders form (/trade) also needs it |
| `ORDER_EMAIL_FROM` (optional) | a sender on a domain verified in Resend, e.g. `Thread and Design Art <orders@threadanddesignart.com>`; also turns on the automatic reply to quote requests |

Add only one gateway's keys and only that one shows. Buyers in India see Razorpay only (PayPal can't take domestic payments).
Prices are converted from rupees (data/prices.js) at live rates from open.er-api.com, refreshed every 6 hours.
Shop policies are in data/policies.js.

## Security
- Never put a key in the code or in GitHub. Keys live only in Vercel > Settings > Environment Variables. Names starting `NEXT_PUBLIC_` are visible to every visitor, so never use that prefix for a secret.
- If a secret is ever shared by mistake, make a new one at Razorpay, PayPal or Resend and replace it in Vercel.
- `next.config.js` lists which other websites the pages may load scripts, frames and data from. Add a site there before using a new widget, chat or analytics tool, or the browser blocks it.
- API routes go through `lib/guard.js` (rate limit, same-site check, body size). Use it in every new route.
- Site-wide rate limit: Vercel > the project > Firewall > add a rate limiting rule for paths starting `/api/`, 60 requests per 60 seconds per IP address.
- Update packages every month: `npm audit`, `npm update`, then `npm run build`.
