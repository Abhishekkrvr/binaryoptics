import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";
import Feature from "@/components/Feature";
import Reveal from "@/components/Reveal";
import Catalog from "@/components/Catalog";
import FaceGuide from "@/components/FaceGuide";
import Mosaic from "@/components/Mosaic";
import Offers from "@/components/Offers";
import Ticker from "@/components/Ticker";
import Marquee from "@/components/Marquee";
import Prices from "@/components/Prices";
import EndCards from "@/components/EndCards";
import MoreCta from "@/components/MoreCta";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import Motion from "@/components/Motion";
import WhatsAppFab from "@/components/WhatsAppFab";
import { PRODUCTS, SITE } from "@/lib/data";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "Binary Optics", url: SITE },
    {
      "@type": "ItemList",
      name: "Binary Optics sunglasses and eyeglasses",
      itemListElement: PRODUCTS.map((p, i) => ({
        "@type": "ListItem", position: i + 1,
        item: { "@type": "Product", name: p.name, image: p.img, brand: { "@type": "Brand", name: "Binary Optics" }, url: SITE,
          ...(p.price ? { offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", url: SITE } } : {}) },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Loader /><Motion /><WhatsAppFab />
      <Nav />
      <main>
        <Hero /><Showcase /><Feature /><Reveal /><Ticker /><Catalog /><FaceGuide /><Mosaic /><Marquee />
        <Offers /><Prices /><EndCards /><MoreCta />
      </main>
      <Footer />
    </>
  );
}
