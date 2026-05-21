import type { Vehicle } from "@/types/vehicle";
import catalog from "./imported-catalog.json";

export const vehicles: Vehicle[] = catalog.vehicles as Vehicle[];
