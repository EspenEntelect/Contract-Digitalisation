import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import ArticleIcon from "@mui/icons-material/Article";
import PersonIcon from "@mui/icons-material/Person";
import List from "@mui/material/List";
import MuiDrawer from "@mui/material/Drawer";
import DrawerHeader from "./DrawerHeader";

const MobileDrawer: React.FC<{
  open: boolean;
  drawerWidth: number;
  theme: any;
  Drawer: any;
  handleDrawerClose: () => void;
}> = ({ open, drawerWidth, theme, Drawer, handleDrawerClose }) => {
  return (
    // TODO impliment background colour 2 when drawer is open. find the class that mui applies to the drawer when open and add background colour 2 to it
    <MuiDrawer
      id="drawer"
      variant="temporary"
      open={open}
      onClose={handleDrawerClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        display: open ? "block" : "none",
        "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
      }}
    >
      <DrawerHeader
        theme={theme}
        DrawerHeader={Drawer}
        handleDrawerClose={handleDrawerClose}
      />
      <Divider />
      <List sx={{ backgroundColor: "var(--background-colour-2)" }}>
        {["Contracts", "Users"].map((text, index) => (
          <ListItem key={text} disablePadding sx={{ display: "block" }}>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? (
                  <ArticleIcon sx={{ color: "var(--secondary-colour)" }} />
                ) : (
                  <PersonIcon sx={{ color: "var(--secondary-colour)" }} />
                )}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </MuiDrawer>
  );
};

export default MobileDrawer;
