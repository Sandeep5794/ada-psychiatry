import { Work_Sans, Playfair } from "next/font/google";
import localFont from "next/font/local";

export const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

export const playfair = Playfair({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const wulkanDisplay = localFont({
  src: [
    {
      path: "./WulkanDisplaySemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./WulkanDisplayBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./WulkanDisplayBlack.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-wulkan-display",
  display: "swap",
});