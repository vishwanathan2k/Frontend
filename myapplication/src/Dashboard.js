import React from "react";

function Dashboard({ onLogout }) {
  return (
    <div style={{ marginTop: "50px", textAlign: "center" }}>
      <h2>Welcome to the Dashboard</h2>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
