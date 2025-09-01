import "./Dashboard.css";
import Dashboard from "../components/organisms/dashboard/DashboardContent";
import { DashboardProvider } from "../providers/dashboardProvider";
import { useNavbarCTX } from "../providers/navbarProvider";

type DashboardProps = {
  drawerState: boolean;
};

const DashboardPage: React.FC<DashboardProps> = ({ drawerState }) => {
  // const { isOpen } = useNavbarCTX();

  return (
    <DashboardProvider>
      <main
        id="dashboard"
        className={
          drawerState ? "dashboard-main-expanded" : "dashboard-main-collapsed"
        }
      >
        <Dashboard />
      </main>
    </DashboardProvider>
  );
};

export default DashboardPage;
