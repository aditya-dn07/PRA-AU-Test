import { Suspense } from "react";
import Footer from "./Footer";

export default function FooterServerWrapper() {
  return (
    <Suspense fallback={<div className="h-64 bg-[#303030]"></div>}>
      <Footer />
    </Suspense>
  );
}
