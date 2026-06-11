import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import DashboardCard from "./components/DashboardCard";
import AppList from "./components/AppList";
import appsData from "./data/apps.json";
import "./App.css";

const App = () => {
  const [apps, setApps] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Simulate an API call to fetch data on component mount
  useEffect(() => {
    // In a real app, this would be an async fetch() request
    setApps(appsData);
  }, []);

  // Compute derived state for filtering
  const filteredApps = apps.filter((app) => {
    const matchesSearch = app.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || app.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">
        {/* KPI Cards Section */}
        <section className="dashboard-grid">
          <DashboardCard
            title="Total Downloads"
            value="16.5M"
            growth="+12.5%"
            icon="⬇️"
          />
          <DashboardCard
            title="Active Users"
            value="4.2M"
            growth="+5.2%"
            icon="👥"
          />
          <DashboardCard
            title="Total Revenue"
            value="$2.5M"
            growth="+18.1%"
            icon="💰"
          />
          <DashboardCard
            title="Average Rating"
            value="4.6"
            growth="+0.2%"
            icon="⭐"
          />
        </section>

        {/* Filters and Search Section */}
        <section className="controls-section">
          <div className="controls-header">
            <h2>Application Performance</h2>
          </div>
          <div className="controls-bar">
            <input
              type="text"
              className="search-input"
              placeholder="Search apps by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              className="category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Health">Health</option>
              <option value="Finance">Finance</option>
              <option value="Gaming">Gaming</option>
              <option value="Education">Education</option>
              <option value="Productivity">Productivity</option>
            </select>
          </div>
        </section>

        {/* Data Table Section */}
        <section className="list-section">
          <AppList apps={filteredApps} />
        </section>
      </main>
    </div>
  );
};

export default App;
