import "./SelectFilter.css";
import Grid from "@mui/material/Grid";
import SelectField from "../../atoms/select/Select";
import { useDashboardCTX } from "../../../providers/dashboardProvider";
import ResetIcon from "../../atoms/resetIcon/ResetIcon";

const SelectFilters: React.FC = () => {
  const {
    statusOptions,
    counterPartyOptions,
    ccbaRepresentativeOptions,
    handleFilterChange,
  } = useDashboardCTX();

  return (
    <Grid id="select-filter-section" container spacing={1}>
      <Grid size={{ xs: 4, md: 4 }} className="filter-select-container">
        <SelectField
          name="status"
          title="Status"
          options={statusOptions}
          onFilter={handleFilterChange}
        />
      </Grid>
      <Grid size={{ xs: 4, md: 4 }} className="filter-select-container">
        <SelectField
          name="counterParty"
          title="Counter Party"
          options={counterPartyOptions}
          onFilter={handleFilterChange}
        />
      </Grid>
      <Grid size={{ xs: 4, md: 4 }}
        className="filter-select-container"
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          height: "100%",
        }}
      >
        <SelectField
          name="ccbaRepresentative"
          title="CCBA Representative"
          options={ccbaRepresentativeOptions}
          onFilter={handleFilterChange}
        />
        <ResetIcon />
      </Grid>
    </Grid>
  );
};

export default SelectFilters;
