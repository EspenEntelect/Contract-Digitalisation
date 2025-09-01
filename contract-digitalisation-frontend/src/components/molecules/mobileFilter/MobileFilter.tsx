import FilterListIcon from "@mui/icons-material/FilterList";
import { useState } from "react";
import FilterDrawer from "./partials/FilterDrawer";

export default function MobileFilter() {
  const [state, setState] = useState(false);

  const toggleDrawer =
    (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event.type === "keydown" &&
        ((event as React.KeyboardEvent).key === "Tab" ||
          (event as React.KeyboardEvent).key === "Shift")
      ) {
        return;
      }

      setState(open);
    };

  return (
    <>
      <FilterListIcon
        sx={{ cursor: "pointer", color: "var(--secondary-colour)" }}
        onClick={toggleDrawer(true)}
      />
      <FilterDrawer toggleDrawer={toggleDrawer} isOpen={state}/>
    </>
  );
}
