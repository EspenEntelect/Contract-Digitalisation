import "./App.css";
import React from "react";
import DashboardPage from "./pages/Dashboard";
import Navbar from "./components/organisms/navbar/Navbar";

function App() {
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

  return (
    <>
      <Navbar setDrawerState={setIsDrawerOpen} isOpen={isDrawerOpen}/>
      <DashboardPage drawerState={isDrawerOpen} />
    </>
  );
}

export default App;
