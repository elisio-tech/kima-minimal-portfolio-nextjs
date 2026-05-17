import localFont from "next/font/local";

export const switzer = localFont({
  src: [
    {
      path: "../public/fonts/Switzer-Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Switzer-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Switzer-Medium.otf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Switzer-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-switzer",
});