import React, {
  createContext,
  useMemo,
  useState,
  useContext,
  useEffect,
} from "react";
import { useStatus } from "../hooks/useStatus";
import type { SelectMenuOption } from "../models/UI/SelectOption";
import { useContracts } from "../hooks/useContracts";
import type { ContractPagination } from "../models/UI/ContractPagination";
import type { Metadata } from "../models/UI/Metadata";
import type { Contract } from "../models/API/Contract";
import type { DashboardFilter } from "../models/UI/DashboardFilter";

type DashboardContextProps = {
  filter: DashboardFilter;
  statusOptions: SelectMenuOption[];
  ccbaRepresentativeOptions: SelectMenuOption[];
  counterPartyOptions: SelectMenuOption[];
  contracts: Contract[];
  metaDataCounter: Metadata;
  totalCount: number;
  rowCount: number;
  isDrawerOpen: boolean;
  handleFilterChange: (event: any) => void;
  getStatuses: () => Promise<void>;
  getContracts: (contractPagination: ContractPagination) => Promise<void>;
  setIsDrawerOpen: (isOpen: boolean) => void;
};

const defaultFilter: DashboardFilter = {
  searchString: "",
  status: "",
  counterParty: "",
  ccbaRepresentative: "",
};

export const DashboardContext = createContext<DashboardContextProps>({
  filter: defaultFilter,
  handleFilterChange: () => {},
  statusOptions: [],
  getStatuses: async () => {},
  ccbaRepresentativeOptions: [],
  counterPartyOptions: [],
  contracts: [],
  metaDataCounter: { drafts: 0, sent: 0, signed: 0, active: 0, expired: 0 },
  totalCount: 0,
  rowCount: 0,
  getContracts: async () => {},
  isDrawerOpen: false,
  setIsDrawerOpen: () => {},
});

export const useDashboardCTX = () => useContext(DashboardContext);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);
  const [filter, setFilter] = useState<DashboardFilter>(defaultFilter);
  const handleFilterChange = (
    event: any
    // | React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    // | Record<string, any>
  ) => {
    if (event.target) {
      setFilter((prevFilter) => ({
        ...prevFilter,
        [event.target.name]: event.target.value,
      }));
    } else if (typeof event === "object") {
      setFilter((prevFilter) => ({
        ...prevFilter,
        ...event,
      }));
    }
  };

  const { statusOptions, getStatuses } = useStatus();
  const {
    ccbaRepresentativeOptions,
    counterPartyOptions,
    contracts,
    metaDataCounter,
    totalCount,
    rowCount,
    getContracts,
  } = useContracts();

  const value = useMemo(
    () => ({
      filter,
      handleFilterChange,
      statusOptions,
      getStatuses,
      ccbaRepresentativeOptions,
      counterPartyOptions,
      contracts,
      metaDataCounter,
      totalCount,
      rowCount,
      getContracts,
      isDrawerOpen,
      setIsDrawerOpen,
    }),
    [
      filter,
      statusOptions,
      getStatuses,
      ccbaRepresentativeOptions,
      counterPartyOptions,
      contracts,
      metaDataCounter,
      totalCount,
      rowCount,
      getContracts,
    ]
  );

  useEffect(() => {
    getStatuses();
  }, []);

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};
