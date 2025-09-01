import { fetchApi } from "./ApiService";
import type { Status } from "../models/API/Status";

export async function fetchStatus() {
  try {
    const response = await fetchApi<Status[]>("Status", "GET");
    console.log("Fetched status:", response);
    return response;

  } catch (error) {
    console.error("Error fetching status:", error);
  }
}
