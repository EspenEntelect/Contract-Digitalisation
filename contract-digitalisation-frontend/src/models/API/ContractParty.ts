import type { Company } from "./Company";
import type { Contract } from "./Contract";

export interface ContractParty {
  contractPartyID: number;
  company: Company;
  contract: Contract;
}
