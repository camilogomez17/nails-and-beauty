import SocialLinks from "./components/SocialLinks";
import {siteMetadata} from "./data/seo";
import {SiteHeader,SiteFooter} from "./components/SiteChrome";
import MobileActions from "./components/MobileActions";
import type { Metadata } from "next";
import "./globals.css";
import "./site-chrome.css";
import "./responsive.css";

export const metadata: Metadata = {
  ...siteMetadata,
  title: "Calle 82 Nails & Beauty Spa | Services & Prices",
  description: "Browse manicure, pedicure, acrylic, dip powder and spa services at Calle 82 Nails & Beauty Spa.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body id="top"><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader/>{children}<SocialLinks/><SiteFooter/><MobileActions/></body></html>;
}
