import * as React from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import type { Company } from "../../../models/API/Company";
import type { ContractType } from "../../../models/API/ContractType";
import type { Status } from "../../../models/API/Status";
import type { User } from "../../../models/API/User";

type Column = {
  id:
    | "id"
    | "title"
    | "type"
    | "status"
    | "counterParty"
    | "effectiveDate"
    | "representative";
  label: string;
  minWidth?: number;
  align?: "right";
  format?: (value: any) => string;
};

type ContractRowData = {
  contractID: number;
  name: string;
  contractType: ContractType;
  status?: Status;
  counterParty: Company;
  effectiveDate: string;
  ccbaRepresentative: User;
};

type StickyHeadTableProps = {
  data: any[]; // current page slice from server
  rowCount: number; // total rows across all pages (server provided)
  page: number; // 0-based index for MUI
  rowsPerPage: number; // page size
  onPageChange: (newPage: number) => void; // triggers fetch in parent
  onRowsPerPageChange: (newRowsPerPage: number) => void; // triggers fetch in parent
};

const columns: readonly Column[] = [
  { id: "id", label: "ID", minWidth: 25 },
  { id: "title", label: "Title", minWidth: 170 },
  { id: "type", label: "Type", minWidth: 80 },
  {
    id: "status",
    label: "Status",
    minWidth: 90,
    format: (value: any) =>
      typeof value === "object" && value !== null ? value.name ?? "" : value,
  },
  {
    id: "counterParty",
    label: "Counterparty",
    minWidth: 150,
  },
  {
    id: "effectiveDate",
    label: "Effective Date",
    minWidth: 170,
    format: (value: string) => new Date(value).toLocaleDateString(),
  },
  {
    id: "representative",
    label: "CCBA Rep",
    minWidth: 150,
  },
];

const StickyHeadTable: React.FC<StickyHeadTableProps> = ({
  data,
  rowCount,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}) => {
  const rows = data.map((item: ContractRowData) => ({
    id: item.contractID || "",
    title: item.name || "",
    type: item.contractType?.type || "",
    effectiveDate: item.effectiveDate || "",
    status: item.status?.name || "",
    counterParty: item.counterParty.name || "",
    representative: item.ccbaRepresentative.name || "",
  }));

  return (
    <Paper>
      <TableContainer>
        <Table stickyHeader aria-label="contracts table">
          {/* table header component */}
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{
                    minWidth: column.minWidth,
                    backgroundColor: "var(--background-colour-2)",
                  }}
                >
                  {column.label}
                </TableCell>
              ))}
              <TableCell
                key={"action"}
                align="right"
                style={{ backgroundColor: "var(--background-colour-2)" }}
              ></TableCell>
            </TableRow>
          </TableHead>
          {/* table body component */}

          <TableBody>
            {rows.map((row, idx) => (
              <TableRow hover tabIndex={-1} key={row.title + idx}>
                {columns.map((column) => {
                  const value = (row as any)[column.id];

                  let bgColor;
                  let textColor = "white";
                  if (column.id === "status") {
                    textColor = "black";

                    if (value === "Draft") {
                      bgColor = "#9E9E9E";
                    } else if (value === "Expired") {
                      bgColor = "#FFA726";
                    } else if (value === "Active") {
                      bgColor = "#66BB6A";
                    } else if (value === "Sent") {
                      bgColor = "#B39DDB";
                    } else if (value === "Signed") {
                      bgColor = "#29B6F6";
                    }
                  } else {
                    textColor = "white";
                  }
                  return (
                    <TableCell key={column.id} align={column.align}>
                      <span
                        style={{
                          color: textColor,
                          backgroundColor: bgColor,
                          padding: "4px 8px",
                          borderRadius: "15px",
                          display: "inline-block",
                        }}
                      >
                        {column.format && typeof value === "number"
                          ? column.format(value)
                          : value}
                      </span>
                    </TableCell>
                  );
                })}
                <TableCell key={"action" + idx} align="right">
                  <ArrowForwardIcon
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      // TODO navigate to details page
                      console.log(row);
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* table paginator component */}
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 100]}
        component="div"
        count={rowCount}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(_, newPage) => onPageChange(newPage)}
        onRowsPerPageChange={(e) => {
          const newSize = parseInt(e.target.value, 10);
          onRowsPerPageChange(newSize);
        }}
      />
    </Paper>
  );
};

export default StickyHeadTable;
