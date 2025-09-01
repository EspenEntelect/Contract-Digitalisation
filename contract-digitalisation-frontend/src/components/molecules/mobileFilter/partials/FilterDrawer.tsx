import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import SelectField from "../../../atoms/select/Select";
import { IconButton, Typography } from "@mui/material";
import ResetIcon from "../../../atoms/resetIcon/ResetIcon";
import ButtonInput from "../../../atoms/button/Button";
import { useDashboardCTX } from "../../../../providers/dashboardProvider";

type Anchor = "right";
type FilterDrawerProps = {
  isOpen: boolean;
  toggleDrawer: (
    open: boolean
  ) => (event: React.KeyboardEvent | React.MouseEvent) => void;
};

const FilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  toggleDrawer,
}) => {
  const anchorRight: Anchor = "right";
  const {
    statusOptions,
    counterPartyOptions,
    ccbaRepresentativeOptions,
    handleFilterChange,
  } = useDashboardCTX();
  const filterObj = [
    {
      Name: "status",
      Title: "Status",
      Options: statusOptions,
      onFilter: handleFilterChange,
    },
    {
      Name: "counterParty",
      Title: "Counter Party",
      Options: counterPartyOptions,
      onFilter: handleFilterChange,
    },
    {
      Name: "ccbaRepresentative",
      Title: "CCBA Representative",
      Options: ccbaRepresentativeOptions,
      onFilter: handleFilterChange,
    },
  ];

  return (
    <Drawer anchor={anchorRight} open={isOpen} onClose={toggleDrawer(false)}>
      <Box
        sx={{
          width: 250,
          paddingTop: "3rem",
          position: "relative",
          minHeight: "100vh",
          boxSizing: "border-box",
        }}
        role="presentation"
        onKeyDown={toggleDrawer(false)}
      >
        <List sx={{ paddingTop: 2  }}>
          {/* Header component */}
          <header>
            <IconButton sx={{ position: "absolute", right: 2 }}>
              <Typography
                sx={{
                  cursor: "pointer",
                }}
                onClick={toggleDrawer(false)}
              >
                Close
              </Typography>
            </IconButton>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
              }}
            >
              <Typography
                variant="h2"
                sx={{ paddingLeft: 2, paddingTop: 7, fontSize: "20px" }}
              >
                Filter Contracts
              </Typography>
              <IconButton sx={{ position: "absolute", right: 2 }}>
                <ResetIcon />
              </IconButton>
            </div>
          </header>

          {/* Filter component */}
          <Box sx={{ marginTop: 2 }}>
            {filterObj.map((optionsObj) => (
              <ListItem key={optionsObj.Name} sx={{ p: "0 0.5rem" }}>
                <SelectField
                  name={optionsObj.Name}
                  title={optionsObj.Title}
                  options={optionsObj.Options}
                  onFilter={optionsObj.onFilter}
                />
              </ListItem>
            ))}
          </Box>
        </List>

        {/* Button component */}
        <Box
          sx={{
            position: "absolute",
            bottom: 16,
            left: 0,
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <ButtonInput
            className="filter-button"
            variant="contained"
            color="primary"
            sx={{
              margin: 2,
              width: "90%",
              height: "30px",
            }}
            onEvent={toggleDrawer(false)}
          >
            View Contracts
          </ButtonInput>
        </Box>
      </Box>
    </Drawer>
  );
};

export default FilterDrawer;
