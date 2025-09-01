import { useState, useCallback } from "react";
import { fetchContracts } from "../services/ContractService";
import type { Contract } from "../models/API/Contract";
import type { SelectMenuOption } from "../models/UI/SelectOption";
import type { ContractPagination } from "../models/UI/ContractPagination";
import type { Metadata } from "../models/UI/Metadata";

export const useContracts = () => {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [counterPartyOptions, setCounterPartyOptions] = useState<
    SelectMenuOption[]
  >([]);
  const [ccbaRepresentativeOptions, setCcbaRepresentativeOptions] = useState<
    SelectMenuOption[]
  >([]);
  const [metaDataCounter, setMetaDataCounter] = useState<Metadata>({
    drafts: 0,
    sent: 0,
    signed: 0,
    active: 0,
    expired: 0,
  });
  const [totalCount, setTotalCount] = useState(0);
  const [rowCount, setRowCount] = useState(0);

  const getContracts = useCallback(
    async (contractPagination: ContractPagination) => {
      const { contractData, totalRowCount, filterCount, metaData } =
        await fetchContracts(
          contractPagination.filter,
          contractPagination.pageNumber + 1,
          contractPagination.pageSize
        );
      setContracts(contractData);
      setTotalCount(totalRowCount);
      setMetaDataCounter(metaData);

      const filtersApplied = Object.entries(contractPagination.filter).filter(
        ([_, v]) => v !== undefined && v !== ""
      );
      setRowCount(filtersApplied.length > 0 ? filterCount : totalRowCount);

      const uniqueCounterParties: SelectMenuOption[] = Array.from(
        new Set(contractData.map((obj) => obj.counterParty.name))
      ).map((counterParty) => ({
        value: counterParty,
        label: counterParty,
      }));
      setCounterPartyOptions(() => uniqueCounterParties);

      const uniqueCCBARepresentative: SelectMenuOption[] = Array.from(
        new Set(contractData.map((obj) => obj.ccbaRepresentative.name))
      ).map((ccbaRepresentative) => ({
        value: ccbaRepresentative,
        label: ccbaRepresentative,
      }));
      setCcbaRepresentativeOptions(() => uniqueCCBARepresentative);
    },
    []
  );

  return {
    counterPartyOptions,
    ccbaRepresentativeOptions,
    contracts,
    metaDataCounter,
    totalCount,
    rowCount,
    getContracts,
  };
};
