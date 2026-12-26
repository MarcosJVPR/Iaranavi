import type { Bi } from "@/lib/i18n";
/** Huehanna, drop 1. */
export const EDITION_SIZE = 150;
export const SIZES = ["XS", "S", "M", "L", "XL"] as const;
export type Size = (typeof SIZES)[number];

/** Presale opens 7 June 2027, 10:00 local time. */
export const PRESALE_OPENS = new Date(2027, 5, 7, 10, 0, 0);

/**
 * Numbers already taken. Only free numbers are ever offered; one list is shared
 * by the men's and women's cuts. (Sample data until the shop is live.)
 */
export const TAKEN_NUMBERS: ReadonlySet<number> = new Set([1, 3, 7, 10, 21, 23, 33, 50, 77, 99, 100, 101, 108, 111, 150]);

export const pad3 = (n: number) => String(n).padStart(3, "0");

/** Price of one piece: [English, Spanish]. `null` hides it everywhere; set it back to ["€690", "690 €"] to show it. */
export const PRICE: Bi | null = null;
