import type { Brand } from "@/types/vehicle";
import catalog from "./imported-catalog.json";

export const brands: Brand[] = catalog.brands as Brand[];
