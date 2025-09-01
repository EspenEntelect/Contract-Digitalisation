import "./DashboardContent.css";
import React, { useEffect, useState } from "react";
import StickyHeadTable from "../../atoms/table/Table";
import { Grid } from "@mui/material";
import DashboardMetadata from "./partials/DashboardMetadata";
import DashboardFilters from "./partials/DashboardFilters";
import { useDashboardCTX } from "../../../providers/dashboardProvider";

const Dashboard: React.FC = () => {
  const [pageNumber, setPageNumber] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const { filter, contracts, rowCount, getContracts } = useDashboardCTX();

  useEffect(() => {
    getContracts({ filter, pageNumber, pageSize });
  }, [getContracts, filter, pageNumber, pageSize]);

  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, md: 12 }}>
        <DashboardMetadata />
      </Grid>

      <Grid size={{ xs: 12, md: 12 }}>
        <section id="dashboard-content">
          <DashboardFilters />
          <StickyHeadTable
            data={contracts}
            rowCount={rowCount}
            page={pageNumber}
            rowsPerPage={pageSize}
            onPageChange={(newPage) => {
              setPageNumber(newPage);
            }}
            onRowsPerPageChange={(newSize) => {
              setPageSize(newSize);
              setPageNumber(0);
            }}
          />
        </section>
      </Grid>
    </Grid>
  );
};

export default Dashboard;
