const API_URL = import.meta.env.VITE_API_URL;

/**
 * A generelized API fetch function that can be used to make requests to the API.
 * It supports different HTTP methods and allows passing parameters as a record.
 * @param endpoint - The API endpoint to fetch. eg Contract
 * @param method - The HTTP method to use for the request. Defaults to 'GET'.
 * @param params - An object containing parameters to be sent with the request.
 * @param pageParams - An object containing parameters to be sent with the request.
 * @param pagination - a flag to indicate whether the return will be paginated. Defaults to false.
 * @returns A promise that resolves to the response of the fetch request.
 * @throws An error if the fetch request fails or if the response is not ok.
 **/
export const fetchApi = async <T>(
  endpoint: string,
  method: "GET" | "POST" | "PUT" | "DELETE" | "HEAD" = "GET",
  bodyParams: Record<string, string> = {},
  queryParams: Record<string, string> = {},
  pageParams: {
    pageNumber?: string;
    pageSize?: string;
  } = {},
): Promise<T> => {
  // console.log(new URLSearchParams([...Object.entries(queryParams), ...Object.entries(pageParams)]).toString());

  const url = new URL(
    `${API_URL}/${endpoint}${
      method === "GET" && pageParams
        ? "?" + new URLSearchParams([...Object.entries(queryParams), ...Object.entries(pageParams)]).toString()
        : ""
    }`
  );
  const options: RequestInit = {
    method,
    headers: { "Content-Type": "application/json" },
  };

  if (!["GET", "HEAD", "DELETE"].includes(method)) {
    options.body = JSON.stringify(bodyParams);
  }

  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(
      `API call failed: ${response.status} ${response.statusText}`
    );
  }

  return (await response.json()) as T;
};
