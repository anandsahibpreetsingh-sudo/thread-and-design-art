# Adding new Etsy listings to the site

`node scripts/add-listings.mjs new.json` adds listings to every file that needs them. The input format is at the top of the script.

- **price**: what a buyer pays on Etsy now (the discounted price while a sale runs), in whole rupees.
- **A separate US price on Etsy**: put the US price in `price`, then add the lower price for everywhere else to `OUTSIDE_US` in `data/prices.js`. Shoppers see and pay the price for the country they ship to (`lib/region.js`).
- **images**: from the listing's image URLs. `.../r/il/3ca647/9141760215/il_794xN.9141760215_hwfn.jpg` becomes `3ca647/9141760215_hwfn`. Keep Etsy's order.
- **Room photos on this site**: some cushion covers show a styled room photo first, made with AI from the real product photo. The file is `public/images/cushions/<listing id>.jpg` and its code, `S<listing id>`, goes first in `data/listings.js`. Keep the real photo after it. Rugs work the same way with `public/images/rugs/<listing id>.jpg` and `R<listing id>`.
- **design**: the design name without the product type, e.g. `Red & Gold Medallion`. The site adds "Chain Stitch Cushion Covers (Pair) | 16 × 16 in".
- **detail**: one plain sentence taken from the Etsy description. Add no facts that are not there.
- **description**: the whole Etsy description, copied as it is, with line breaks as `\n`. The story, details and care on the product page come from it (`data/stories.js`). Without it the page shows standard details for that type of piece. If Etsy has no story for a listing, write one from its photo in `data/stories-written.js`.
- **Several sizes on Etsy**: the site sells one size per listing. Use the lowest price and the size it belongs to, and end `detail` with "The price shown is for the 2 × 5 ft size. Larger sizes, up to 8 × 10 ft, can be ordered on Etsy or by message."
- **Category** comes from the title (`classify` in `app/catalog.js`): "Hand Block Print Quilt ...", "Block Print Throw ..." or "Dabu Print Throw ...", jacket, "Silk Wall Hanging ...", cushion/pillow, pashmina/shawl/scarf, otherwise rug.
- **4 weeks or more to dispatch**: also add the id to `SLOW` in `app/merchant-feed.xml/route.js`, so it stays out of Google Shopping.

Check with a build (`npx next build`), then open a pull request. Vercel sometimes fails while fetching Google Fonts; an empty commit retries it.
Google Merchant Center reads `/merchant-feed.xml` every day, so nothing needs doing there.
