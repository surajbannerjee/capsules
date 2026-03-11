import { Host_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MenuBar from "@/components/MenuBar";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host-grotesk",
  subsets: ["latin"],
});

export const metadata = {
  title: "Capsules | Smooth Scroll & Icons",
  description: "Next.js project with GSAP Smooth Scroll and Iconify Icons",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${hostGrotesk.variable} antialiased`}>
        <Header />
        <SmoothScroll>
          {children}
          <Footer />
        </SmoothScroll>
        <MenuBar />
      </body>
    </html>
  );
}
