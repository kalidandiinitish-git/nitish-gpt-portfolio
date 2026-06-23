import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class names intelligently (dedupes conflicting classes). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
