import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-brand">Analytics Dashboard</h1>
        <div className="navbar-profile">
          <div className="avatar">A</div>
          <span>Admin User</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
