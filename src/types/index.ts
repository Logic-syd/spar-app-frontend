// src/types/index.ts
export type Deal = {
  id: string;
  productName: string;
  productName_de: string;
  supermarket: "Lidl" | "Rewe" | "Aldi" | "Kaufland";
  price: number;
  unit: string; // e.g., "kg", "Stück", "Liter"
  imageUrl: string;
  validUntil: string; // Format: YYYY-MM-DD
};
