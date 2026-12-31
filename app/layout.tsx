import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter-tight";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const TITLE = "Binary Optics | Sunglasses & Eyeglasses online";
const DESC = "Binary Optics is an online store for prescription glasses and sunglasses. Browse square, round and cat-eye frames.";
export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESC, url: "/", siteName: "Binary Optics", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#fbfcf6" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head><noscript><style>{"[data-split]{visibility:visible!important}"}</style></noscript><script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('bo-intro'))document.documentElement.classList.add('seen')}catch(e){}" }} /></head><body><SmoothScroll />{children}</body></html>;
}
