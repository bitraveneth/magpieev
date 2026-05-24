/** USD bands (Excel prices are mostly USD or CNY converted in filter) */
export const BUDGET_FILTERS = [
  { id: "under-40", min: 0, max: 40000 },
  { id: "40-60", min: 40000, max: 60000 },
  { id: "60-80", min: 60000, max: 80000 },
  { id: "80-100", min: 80000, max: 100000 },
  { id: "over-100", min: 100000, max: Infinity },
] as const;

export const RANGE_FILTERS = [
  { id: "under-400", min: 0, max: 400 },
  { id: "400-500", min: 400, max: 500 },
  { id: "500-600", min: 500, max: 600 },
  { id: "over-600", min: 600, max: Infinity },
] as const;

export type BudgetFilterId = (typeof BUDGET_FILTERS)[number]["id"];
export type RangeFilterId = (typeof RANGE_FILTERS)[number]["id"];
