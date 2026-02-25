import React, { useState } from "react";
import "./Issues.scss";

const Issues = () => {
  // Dummy data for UI demonstration
  const [issues] = useState([
    {
      id: 1,
      title: "Pothole on Main St",
      description:
        "Large pothole causing traffic slowdowns near the central library.",
      status: "Open",
      date: "2023-10-25",
      location: "Downtown",
    },
    {
      id: 2,
      title: "Broken Streetlight",
      description: "Streetlight #402 is flickering constantly.",
      status: "In Progress",
      date: "2023-10-24",
      location: "Westside",
    },
    {
      id: 3,
      title: "Graffiti in Park",
      description: "Vandalism on the park benches.",
      status: "Resolved",
      date: "2023-10-20",
      location: "City Park",
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case "Open":
        return "status-open";
      case "In Progress":
        return "status-progress";
      case "Resolved":
        return "status-resolved";
      default:
        return "";
    }
  };

  return (
    <div className="issues-page">
      <div className="issues-header">
        <h2>Community Issues</h2>
        <button className="btn-report">+ Report Issue</button>
      </div>

      <div className="issues-grid">
        {issues.map((issue) => (
          <div key={issue.id} className="issue-card">
            <div className={`status-badge ${getStatusColor(issue.status)}`}>
              {issue.status}
            </div>
            <h3>{issue.title}</h3>
            <p className="description">{issue.description}</p>
            <div className="meta-info">
              <span>📍 {issue.location}</span>
              <span>📅 {issue.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Issues;
