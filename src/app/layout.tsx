import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "CJ Jewellery | Middlesbrough Gold, Silver, Diamonds & Watches",
  description:
    "Middlesbrough-based Jewellery expert at 139 Linthorpe Road, TS1 5ED. Gold, Silver, Diamonds & Watches. Call or Text 07459 372782.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#faf7f2] text-[#2c180e] font-sans selection:bg-[#b9977b]/25 selection:text-[#2a160c]">
        {children}
      </body>
    </html>
  );
}
