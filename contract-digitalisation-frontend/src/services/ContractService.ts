import { fetchApi } from "./ApiService";
import type { Contract } from "../models/API/Contract";
import type { Metadata } from "../models/UI/Metadata";
import type { DashboardFilter } from "../models/UI/DashboardFilter";

type ContractsResponse = {
  contractData: Contract[];
  totalRowCount: number;
  filterCount: number;
  metaData: Metadata;
}

export async function fetchContracts(
  searchFilters: DashboardFilter = {},
  pageNumber: number,
  pageSize: number
): Promise<ContractsResponse> {
  try {
    const filterParams = Object.fromEntries(
      Object.entries(searchFilters).filter(
        ([_, v]) => v !== undefined && v !== ""
      )
    ) as Record<string, string>;

    const pageParams = {
      pageSize: pageSize.toString(),
      pageNumber: pageNumber.toString(),
    };

    const response = await fetchApi<ContractsResponse>(
      "Contract",
      "GET",
      {},
      filterParams,
      pageParams
    );
    console.log("Fetched contracts:", response);

    return {
      contractData: Array.isArray(response.contractData)
        ? response.contractData
        : [],
      totalRowCount: response.totalRowCount ? response.totalRowCount : 0,
      filterCount: response.filterCount ? response.filterCount : 0,
      metaData: response.metaData
        ? response.metaData
        : {
            drafts: 0,
            sent: 0,
            signed: 0,
            active: 0,
            expired: 0,
          },
    };
  } catch (error) {
    console.error("Error fetching contracts:", error);
    return {
      contractData: [],
      totalRowCount: 0,
      filterCount: 0,
      metaData: {
        drafts: 0,
        sent: 0,
        signed: 0,
        active: 0,
        expired: 0,
      },
    };
  }
}
