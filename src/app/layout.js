import { Host_Grotesk } from "next/font/google";
import "./globals.css";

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
    <html lang="en" className="lenis">
      <body className={`${hostGrotesk.variable} antialiased `}>
        {children}
      </body>
    </html>
  );
}
