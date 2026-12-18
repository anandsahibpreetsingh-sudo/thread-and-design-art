import { Suspense } from "react";
import Thanks from "./Thanks";

export const metadata = { title: "Thank you for your order", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Thanks />
    </Suspense>
  );
}
