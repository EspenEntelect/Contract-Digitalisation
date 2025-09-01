import React from "react";

type MetadataItemProps = {
  icon: React.ReactNode;
  label: string;
  count: number;
}

const MetadataItem: React.FC<MetadataItemProps> = ({ icon, label, count }) => {
  return (
    <article className="dashboard-metadata-item">
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        {icon}
        <p className="metadata-label">{label}</p>
      </div>
      <p className="metadata-counter">{count}</p>
    </article>
  );
};

export default MetadataItem;
