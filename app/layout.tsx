import MobileActions from "./components/MobileActions";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calle 82 Nails & Beauty Spa | Services & Prices",
  description: "Browse manicure, pedicure, acrylic, dip powder and spa services at Calle 82 Nails & Beauty Spa.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<MobileActions/></body></html>;
}
