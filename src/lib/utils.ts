import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind classes safely, e.g. cn("px-4", isActive && "bg-black") */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
