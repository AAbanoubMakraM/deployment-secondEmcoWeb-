import type { Metadata } from "next";
import { Geist, Geist_Mono  , Roboto} from "next/font/google";
import "./globals.css";

import { MenuProvider } from "@/app/components/sub/MenuContext";




const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EMCO",
  description: "EGYPTIAN MARKETING COMPANY",
};


const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],  
  style: ["normal", "italic"], 
});



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${roboto.variable}  h-full antialiased`}
    >

      <body className="min-h-full flex flex-col">
        
        <MenuProvider>
          {children}
        </MenuProvider>
        
        </body>
    </html>
  );
}
