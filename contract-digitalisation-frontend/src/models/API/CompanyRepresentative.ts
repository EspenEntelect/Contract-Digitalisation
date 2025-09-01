import type { AssociationType } from "./AssociationType";
import type { Company } from "./Company";
import type { User } from "./User";

export interface CompanyRepresentative {
  companyRepresentativeID: number;
  user: User;
  company: Company;
  associationType: AssociationType;
}