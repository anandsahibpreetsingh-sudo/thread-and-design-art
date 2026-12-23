// Which payment gateways are switched on. Set the keys in Vercel (Settings > Environment Variables)
// and redeploy; until then the site keeps sending buyers to Etsy.
export const PAY = {
  paypal: !!process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID,
  razorpay: !!process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
};
// Razorpay takes buyers outside India only after it approves the account for international cards.
// Once approved, set NEXT_PUBLIC_RAZORPAY_INTERNATIONAL=1 in Vercel and redeploy.
export const RAZORPAY_INTL = process.env.NEXT_PUBLIC_RAZORPAY_INTERNATIONAL === "1";
export const PAY_ON = PAY.paypal || PAY.razorpay;
