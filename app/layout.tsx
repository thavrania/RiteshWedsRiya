import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr Ritesh Weds Riya | Wedding Invitation",
  description: "With love and blessings, join us to celebrate the wedding of Dr Ritesh and Riya on 17 January 2027.",
  metadataBase: new URL("https://riteshwedsriya.vercel.app"),
  openGraph: {
    title: "Dr Ritesh Weds Riya",
    description: "A celebration of love, family and forever. 17 January 2027.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (<html lang="en"><body>{children}</body></html>);
}