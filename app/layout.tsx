import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dr. Ritesh Weds Riya | Wedding Invitation | 17 January 2027 | Jetpur",
  description: "With the Divine Grace of Jhulelal Sai, join us to celebrate the wedding of Dr. Ritesh (son of Mrs. Reemben & Mr. Kishanbhai Gurnani) and Riya (daughter of Mrs. Sonalben & Mr. Kishanbhai Lalwani) on 17 January 2027 at The Champasik Regency, Pithadiya, Jetpur.",
  metadataBase: new URL("https://riteshwedsriya.vercel.app"),
  keywords: ["Dr. Ritesh Weds Riya", "Gurnani Lalwani wedding", "wedding invitation", "Jetpur", "The Champasik Regency", "17 January 2027"],
  openGraph: {
    title: "Dr. Ritesh Weds Riya | 17 January 2027",
    description: "Your Presence, Our Precious Gift. Wedding celebrations on 16–17 January 2027 at The Champasik Regency, Pithadiya, Jetpur.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (<html lang="en"><body>{children}</body></html>);
}