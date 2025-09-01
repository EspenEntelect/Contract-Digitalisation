import type { CompanyRepresentative } from "./CompanyRepresentative";
import type { CompanyType } from "./CompanyType";

export interface Company {
  companyID: number;
  externalID: string;
  parentCompanyID?: number | null;
  name: string;
  companyType: CompanyType;
  companyRepresentatives: CompanyRepresentative[];
}
