import "./Navbar.css";
import {
  styled,
  useTheme,
  type Theme,
  type CSSObject,
} from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import CssBaseline from "@mui/material/CssBaseline";
import useMediaQuery from "@mui/material/useMediaQuery";
import MobileDrawer from "./partials/MobileDrawer";
import DesktopDrawer from "./partials/DesktopDrawer";
import NavigationBar from "./partials/NavigationBar";
import type { NavigationBarProps } from "../../../models/UI/Navbar";

// TODO move the navbar into the organisms folder as it contains multiple atoms and molecules
// TODO add a context for the navbar and drawer state and prevent prop drilling from app.tsx
const drawerWidth = 240;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  width: drawerWidth,
  //   backgroundColor: "#1E1E1E",
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  variants: [
    {
      props: ({ open }) => open,
      style: {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": openedMixin(theme),
      },
    },
    {
      props: ({ open }) => !open,
      style: {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": closedMixin(theme),
      },
    },
  ],
}));

export default function NagivationBar({
  isOpen,
  setDrawerState,
}: NavigationBarProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery("(max-width:768px)");
  const handleDrawerClose = () => {
    setDrawerState(false);
  };

  return (
    <Box sx={{ display: "flex", p: 5.5 }}>
      <CssBaseline />
      <NavigationBar isOpen={isOpen} setDrawerState={setDrawerState} />
      {/* Drawer logic for mobile and desktop */}
      {isMobile ? (
        <MobileDrawer
          open={isOpen}
          drawerWidth={drawerWidth}
          theme={theme}
          Drawer={DrawerHeader}
          handleDrawerClose={handleDrawerClose}
        />
      ) : (
        <DesktopDrawer
          open={isOpen}
          theme={theme}
          Drawer={Drawer}
          DrawerHeader={DrawerHeader}
          handleDrawerClose={handleDrawerClose}
        />
      )}
    </Box>
  );
}
