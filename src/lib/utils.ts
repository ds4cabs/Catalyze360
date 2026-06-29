import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

export function formatPct(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export function scoreTone(score: number): "good" | "warn" | "bad" {
  if (score >= 67) return "good";
  if (score >= 34) return "warn";
  return "bad";
}
