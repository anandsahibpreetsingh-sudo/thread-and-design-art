# Thread and Design Art storefront

A product-showcase site for the Etsy shop. Visitors browse here and buy on Etsy (Etsy handles payment).

## Run locally
    npm install
    npm run dev        # http://localhost:3000

## Deploy (Vercel)
1. Create a GitHub repo and push this folder.
2. On vercel.com choose "Add New > Project", import the repo, click Deploy (no settings needed).
3. Project > Settings > Domains: add your own domain.

## Edit products
Open `data/products.js`. Each product has an Etsy listing id, title, size and images.
To add photos, copy them into `public/images/` and list the file names in `images: [...]`.
Products with no images show a "Photos on Etsy" tile.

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
