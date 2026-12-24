import ShopClient from "../ShopClient";

export const metadata = {
  title: "Shop",
  description:
    "Browse every handmade Kashmiri rug, cushion cover and pashmina shawl. Filter by size, material and technique.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  return <ShopClient />;
}
