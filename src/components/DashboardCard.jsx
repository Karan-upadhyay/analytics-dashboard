import React from "react";

const DashboardCard = ({ title, value, growth, icon }) => {
  // Determine if growth is positive to apply correct styling
  const isPositive = growth.startsWith("+");

  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
        <span className="card-icon">{icon}</span>
      </div>
      <div className="card-body">
        <h2 className="card-value">{value}</h2>
        <span className={`card-growth ${isPositive ? "positive" : "negative"}`}>
          {growth} since last month
        </span>
      </div>
    </div>
  );
};

export default DashboardCard;
