import { fetchStatus } from "../services/StatusService";
import type { Status } from "../models/API/Status";
import { useCallback, useState } from "react";
import type { SelectMenuOption } from "../models/UI/SelectOption";

export const useStatus = () => {
  const [statusOptions, setStatusOptions] = useState<SelectMenuOption[]>([]);

  // is the use callback necessary here since we have a useEffect that calls it?
  const getStatuses = useCallback(async () => {
    const status = await fetchStatus();
    let newStatusOptions: SelectMenuOption[] = [];

    status?.map((s: Status) => {
      newStatusOptions.push({
        value: s.name,
        label: s.name,
      });
    });

    setStatusOptions(() => newStatusOptions);
  }, []);

  return { statusOptions, getStatuses };
};
