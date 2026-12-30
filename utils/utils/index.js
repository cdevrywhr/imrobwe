import { useLayoutEffect, useEffect } from "react";

export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ISOToDate(date) {
  if (date) {
    let convertDate = new Date(date);
    return (
      convertDate.getFullYear() +
      "-" +
      (convertDate.getMonth() + 1) +
      "-" +
      convertDate.getDate()
    );
  }
}

export function getRandomImage() {
  const randomImageUrl = [
    "https://raw.githubusercontent.com/cdevrywhr/imrobwe-web/refs/heads/concert/blog/bestof2024/DSC06269-Enhanced-NR.jpg",
    "https://raw.githubusercontent.com/cdevrywhr/imrobwe-web/refs/heads/concert/blog/bestof2024/DSC04277-Enhanced-NR.jpg",
  ];
  return randomImageUrl[Math.floor(Math.random() * randomImageUrl.length)];
}
