import React from "react";
import { useSelector } from "react-redux";
import "./Profile.scss";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="profile-container">
      <div className="profile-header-card">
        <div className="avatar-circle">
          {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
        </div>
        <div className="user-info">
          <h2>{user?.name || "User Name"}</h2>
          <p>{user?.email || "user@example.com"}</p>
          <span className="role-badge">Citizen</span>
        </div>
        <button className="btn-edit">Edit Profile</button>
      </div>

      <div className="profile-content">
        <div className="section-card">
          <h3>My Reports</h3>
          <div className="empty-list">
            <p>You haven't submitted any reports yet.</p>
            <button className="btn-link">Submit your first report</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
