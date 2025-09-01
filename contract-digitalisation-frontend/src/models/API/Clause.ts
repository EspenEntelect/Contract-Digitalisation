import type { ClauseCategory } from "./ClauseCategory";

export interface Clause {
  clauseID: number;
  name: string;
  description: string;
  richText: string;
  interpretation: string;
  clauseOrder: number;
  clauseCategory: ClauseCategory;
}
