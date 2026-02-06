import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from '@clerk/nextjs'
import Provider from "./provider";

const appFont = DM_Sans({
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: "Uiux Mockup generator app",
  description: "Grnerate high quality free uiux mobile and web mockup designs ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body
      className={appFont.className}
      >
        <Provider>{children}</Provider>
        
      </body>
    </html>
    </ClerkProvider>
  );
}
