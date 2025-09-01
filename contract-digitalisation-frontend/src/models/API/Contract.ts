import type { ContractType } from "./ContractType";
import type { Status } from "./Status";
import type { User } from "./User";

export interface Contract {
  contractID: number;
  contractIdentifier: string;
  name: string;
  description: string;
  versionNumber: string;
  effectiveDate: string; // ISO date string
  signedDate: string; // ISO date string
  endTime: string; // ISO date string
  physicalStorageURL: string;
  counterParty: User;
  ccbaRepresentative: User;
//   counterParty: string;
//   ccbaRepresentative: string;
  status: Status;
  contractType: ContractType;
  // contractParties: ContractParty[];
  // contractSignatories: ContractSignatory[];
  // contractClauses: ContractClause[];
}
