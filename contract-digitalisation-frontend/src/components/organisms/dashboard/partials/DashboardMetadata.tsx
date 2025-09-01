import "./DashboardMetadata.css";
import ArticleIcon from "@mui/icons-material/Article";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import SendIcon from "@mui/icons-material/Send";
import MetadataItem from "../../../molecules/MetadataItem";
import { useDashboardCTX } from "../../../../providers/dashboardProvider";

const DashboardMetadata: React.FC = () => {
  const { metaDataCounter, totalCount } = useDashboardCTX();

  return (
    <section id="dashboard-metadata-section">
      <div id="dashboard-contract-counter">
        <p>Total Contracts</p>
        <p className="metadata-main-counter">{totalCount}</p>
      </div>

      <div id="dashboard-metadata-items">
        <MetadataItem
          icon={<ArticleIcon style={{ color: "#9E9E9E" }} />}
          label="Drafts"
          count={metaDataCounter.drafts}
        />
        <MetadataItem
          icon={<SendIcon style={{ color: "#B39DDB" }} />}
          label="Sent"
          count={metaDataCounter.sent}
        />
        <MetadataItem
          icon={<EditSquareIcon style={{ color: "#29B6F6" }} />}
          label="Signed"
          count={metaDataCounter.signed}
        />
        <MetadataItem
          icon={<ArticleIcon style={{ color: "#66BB6A" }} />}
          label="Active"
          count={metaDataCounter.active}
        />
        <MetadataItem
          icon={<ArticleIcon style={{ color: "#FFA726" }} />}
          label="Expired"
          count={metaDataCounter.expired}
        />
      </div>
    </section>
  );
};

export default DashboardMetadata;
