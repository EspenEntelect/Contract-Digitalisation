import CachedIcon from "@mui/icons-material/Cached";
import { useDashboardCTX } from "../../../providers/dashboardProvider";

export default function ResetIcon() {
  const { handleFilterChange } = useDashboardCTX();

  return (
    <CachedIcon
      style={{ cursor: "pointer", color: "var(--secondary-colour)" }}
      onClick={() =>
        handleFilterChange({
          searchString: "",
          status: "",
          counterParty: "",
          ccbaRepresentative: "",
        })
      }
    />
  );
}
