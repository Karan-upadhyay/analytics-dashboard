import React from "react";

const AppList = ({ apps }) => {
  if (apps.length === 0) {
    return (
      <div className="empty-state">
        No applications found matching your criteria.
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="app-table">
        <thead>
          <tr>
            <th>App Name</th>
            <th>Category</th>
            <th>Downloads</th>
            <th>Rating</th>
            <th>Revenue</th>
          </tr>
        </thead>
        <tbody>
          {apps.map((app) => (
            <tr key={app.id}>
              <td className="font-medium">{app.name}</td>
              <td>
                <span className={`badge badge-${app.category.toLowerCase()}`}>
                  {app.category}
                </span>
              </td>
              <td>{app.downloads}</td>
              <td>
                <span className="rating">⭐ {app.rating}</span>
              </td>
              <td className="font-medium text-success">{app.revenue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AppList;
