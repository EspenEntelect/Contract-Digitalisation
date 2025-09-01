import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import ArticleIcon from "@mui/icons-material/Article";
import PersonIcon from "@mui/icons-material/Person";
import List from "@mui/material/List";

const DesktopDrawer: React.FC<{
  open: boolean;
  theme: any; // TODO type these properly with the correct library (Theme, drawer etc)
  Drawer: any;
  DrawerHeader: any;
  handleDrawerClose: () => void;
}> = ({ open, theme, Drawer, DrawerHeader, handleDrawerClose }) => {
  return (
    <Drawer id="drawer" variant="permanent" open={open}>
      {/* TODO call drawer header component here */}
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
      <Divider />
      <List sx={{ backgroundColor: "var(--background-colour-2)" }}>
        {["Contracts", "Users"].map((text, index) => (
          <ListItem key={text} disablePadding sx={{ display: "block" }}>
            <ListItemButton
              sx={[
                {
                  minHeight: 48,
                  px: 2.5,
                },
                open
                  ? {
                      justifyContent: "initial",
                    }
                  : {
                      justifyContent: "center",
                    },
              ]}
            >
              <ListItemIcon
                sx={[
                  {
                    minWidth: 0,
                    justifyContent: "center",
                  },
                  open
                    ? {
                        mr: 3,
                      }
                    : {
                        mr: "auto",
                      },
                ]}
              >
                {index % 2 === 0 ? (
                  <ArticleIcon sx={{ color: "var(--secondary-colour)" }} />
                ) : (
                  <PersonIcon sx={{ color: "var(--secondary-colour)" }} />
                )}
              </ListItemIcon>
              <ListItemText
                primary={text}
                sx={[
                  open
                    ? {
                        opacity: 1,
                      }
                    : {
                        opacity: 0,
                      },
                ]}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default DesktopDrawer;
