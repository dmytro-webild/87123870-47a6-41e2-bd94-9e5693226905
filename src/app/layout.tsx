import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'The Viet Banh Mi & Boba | Biloxi, MS',
  description: 'Authentic Vietnamese restaurant and boba tea shop in Biloxi. Foot-long Bánh Mì, fresh ingredients, and real taro boba. Family owned and operated.',
  openGraph: {
    "title": "The Viet Banh Mi & Boba | Best on the Gulf Coast",
    "description": "Authentic Vietnamese food in Biloxi.",
    "siteName": "The Viet Banh Mi & Boba",
    "type": "website"
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
