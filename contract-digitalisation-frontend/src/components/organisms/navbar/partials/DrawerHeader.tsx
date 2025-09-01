import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import IconButton from "@mui/material/IconButton";

export default function DrawerHeader({
  theme,
  DrawerHeader,
  handleDrawerClose,
}: {
  theme: any;
  DrawerHeader: any;
  handleDrawerClose: () => void;
}) {
  return (
    <DrawerHeader sx={{ backgroundColor: "var(--background-colour-2)" }}>
      <IconButton onClick={handleDrawerClose}>
        {theme.direction === "rtl" ? (
          <ChevronRightIcon
            id="right-chevron-icon"
            sx={{ color: "var(--secondary-colour)" }}
          />
        ) : (
          <ChevronLeftIcon sx={{ color: "var(--secondary-colour)" }} />
        )}
      </IconButton>
    </DrawerHeader>
  );
}
