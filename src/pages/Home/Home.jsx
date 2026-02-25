import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Home.scss";

const Home = () => {
  console.log("Rendering Home component");  
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome back, {user?.name || "Citizen"}!</h1>
          <p>
            Together we can build a safer, cleaner community. Report issues,
            track progress, and make a difference.
          </p>
          <div className="hero-actions">
            <Link to="/issues" className="btn btn-primary">
              View Issues
            </Link>
            <button className="btn btn-secondary">Report New Issue</button>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stat-card">
          <h3>12</h3>
          <p>Issues Reported</p>
        </div>
        <div className="stat-card">
          <h3>5</h3>
          <p>Resolved</p>
        </div>
        <div className="stat-card">
          <h3>7</h3>
          <p>In Progress</p>
        </div>
      </section>

      <section className="recent-activity">
        <h2>Recent Activity</h2>
        <div className="empty-state">
          <p>No recent activity to show.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
