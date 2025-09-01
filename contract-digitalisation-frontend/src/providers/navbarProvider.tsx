import {
  useTheme,
} from "@mui/material/styles";
import { createContext, useContext, useMemo, useState } from "react";

type NavbarContextProps = {
  theme: any;
  isOpen: boolean;
  setDrawerState: (isOpen: boolean) => void;
  handleDrawerClose: () => void;
  handleDrawerOpen: () => void;
};

const NavbarContext = createContext<NavbarContextProps>({
  theme: null,
  isOpen: false,
  setDrawerState: () => {},
  handleDrawerClose: () => {},
  handleDrawerOpen: () => {},
});

export const useNavbarCTX = () => useContext(NavbarContext);

export const NavbarProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const theme = useTheme();
  const [isOpen, setDrawerState] = useState(false);
  console.log("isOpen in Provider: ", isOpen);
  console.log("setDrawerState in Provider: ", setDrawerState);
  const handleDrawerClose = () => {
    setDrawerState(false);
  };

    const handleDrawerOpen = () => {
    setDrawerState(true);
  };

  const value = useMemo(
    () => ({
      theme,
      isOpen,
      setDrawerState,
      handleDrawerClose,
      handleDrawerOpen,
    }),
    [theme, setDrawerState]
  );

  return (
    <NavbarContext.Provider value={value}>{children}</NavbarContext.Provider>
  );
};
