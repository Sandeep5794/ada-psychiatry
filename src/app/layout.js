import { Work_Sans, Playfair  } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import {workSans, playfair, wulkanDisplay} from "@/app/fonts";

// const workSans = Work_Sans({
//   subsets: ["latin"],
//   variable: "--font-work-sans",
//   display: "swap",
// });

// const playfair = Playfair({
//   subsets: ["latin"],
//   variable: "--font-playfair",
//   display: "swap",
// });

export const metadata = {
  title: "Ada Psychiatry",
  description: "Mental Health Provider",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${workSans.variable} ${playfair.variable} ${wulkanDisplay.variable} h-full antialiased`}
    >
        
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
