import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Navbar from "../component/layout/Navbar";
import Footer from "../component/layout/Footer";
import PageLoader from "../component/layout/PageLoader";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Armanaa Interiors | Crafting Luxury Spaces",
  description:
    "Armanaa Interiors designs and builds bespoke modular kitchens and luxury interiors, from concept to installation in 3-4 weeks.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PageLoader />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
