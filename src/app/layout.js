import { Fraunces, DM_Sans } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// Fraunces: soft, slightly wonky serif used for headings and italic accents.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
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
      className={`${fraunces.variable} ${dmSans.variable} antialiased`}
    >
      <body className="grain min-h-screen overflow-x-clip">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
