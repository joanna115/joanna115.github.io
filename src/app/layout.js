import { Bricolage_Grotesque, Instrument_Serif, DM_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
});

export const metadata = {
  title: "Joanna Geara · Marketing Portfolio",
  description:
    "Portfolio of Joanna Joseph Geara, Business – Marketing student at Notre Dame University seeking a marketing internship.",
};

export const viewport = {
  themeColor: "#fff7ef",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${dmSans.variable} antialiased`}
    >
      <body className="grain min-h-screen overflow-x-clip">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
