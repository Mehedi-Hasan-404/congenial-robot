import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://allutools.com"),
  title: "AlluTools — Free Online Tools",
  description: "Fast, simple and free online tools for images, PDFs, text, QR codes and everyday tasks.",
  applicationName: "AlluTools",
  keywords: ["online tools", "image compressor", "QR code generator", "PDF tools", "word counter"],
  openGraph: {
    title: "AlluTools — Free Online Tools",
    description: "Useful tools. No fuss. Get things done.",
    url: "https://allutools.com",
    siteName: "AlluTools",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
