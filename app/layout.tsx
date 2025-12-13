import type { Metadata } from "next";
import { Geist, Geist_Mono,Syne,Inter,Story_Script } from "next/font/google";
import "./globals.css";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
 
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
   display:'swap'
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
   display:'swap'
});

const storyscript = Story_Script({
  variable: "--font-storyscript",
  weight:"400",
  subsets: ["latin"],
   display:'swap'
});



export const metadata: Metadata = {
  title: "Printhub",
  description: "Printhub nextjs project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
