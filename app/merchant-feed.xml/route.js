// Product feed for Google Merchant Center: https://threadanddesignart.com/merchant-feed.xml
import { PRICES_CURRENCY } from "../../data/prices";
import { productFeed } from "../feed";

export const dynamic = "force-static";

export const GET = () => productFeed((inr) => `${inr}.00 ${PRICES_CURRENCY}`);
