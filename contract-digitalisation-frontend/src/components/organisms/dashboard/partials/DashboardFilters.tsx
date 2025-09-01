import "./DashboardFilters.css";
import ButtonInput from "../../../atoms/button/Button";
import SearchField from "../../../atoms/searchField/SearchField";
import SelectFilters from "../../../molecules/desktopFilter.tsx/SelectFilter";
import AddIcon from "@mui/icons-material/Add";
import { useScreenWidth } from "../../../../hooks/useLayout";
import { useDashboardCTX } from "../../../../providers/dashboardProvider";
import { Box, Grid } from "@mui/material";
import MobileFilter from "../../../molecules/mobileFilter/MobileFilter";

const DashboardFilters: React.FC = () => {
  const width = useScreenWidth(); // TODO replace with useMediaQuery
  const { handleFilterChange } = useDashboardCTX();

  return (
    <>
      {width > 1300 ? (
        <Grid container className="dashboard-content-header">
          <Grid>
            <SearchField onFilter={handleFilterChange}></SearchField>
          </Grid>
          <Grid size={{ xs: 6, md: 6 }}>
            <SelectFilters />
          </Grid>
          <Grid>
            <ButtonInput
              className="create-contract"
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
            >
              CREATE CONTRACT
            </ButtonInput>
          </Grid>
        </Grid>
      ) : width > 768 ? (
        <article className="dashboard-content-header">
          <SearchField onFilter={handleFilterChange}></SearchField>
          <ButtonInput
            className="create-contract"
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
          >
            CREATE CONTRACT
          </ButtonInput>
          <SelectFilters />
        </article>
      ) : (
        <article className="dashboard-content-header">
          <Box sx={{ display: "flex", alignItems: "flex-end", gap: "2rem" }}>
            <SearchField onFilter={handleFilterChange}></SearchField>
            {/* TODO add background effect on hover like other mui components */}
            <MobileFilter />
          </Box>
          <ButtonInput
            className="create-contract"
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
          >
            CREATE CONTRACT
          </ButtonInput>
        </article>
      )}
    </>
  );
};
export default DashboardFilters;
