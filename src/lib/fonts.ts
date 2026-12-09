import localFont from "next/font/local";

export const fraunces = localFont({
  src: "../../public/fonts/fraunces-latin.woff2",
  variable: "--font-fraunces",
  display: "swap",
  weight: "300 900",
});

export const outfit = localFont({
  src: "../../public/fonts/outfit-latin.woff2",
  variable: "--font-outfit",
  display: "swap",
  weight: "300 700",
});

export const caveat = localFont({
  src: "../../public/fonts/caveat-latin.woff2",
  variable: "--font-caveat",
  display: "swap",
  weight: "500 600",
});
