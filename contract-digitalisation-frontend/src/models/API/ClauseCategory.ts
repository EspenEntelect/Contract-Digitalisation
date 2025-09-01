import type { Clause } from "./Clause";

export interface ClauseCategory {
  clauseCategoryID: number;
  name: string;
  description: string;
  order: number;
  clauses: Clause[];
}
