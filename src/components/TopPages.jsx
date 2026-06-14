import React from "react";

export default function TopPages({ pages = [] }) {
  const max = pages.length ? Math.max(...pages.map((p) => p.views)) : 1;

  return (
    <div className="top-pages">
      <div className="section-label">Top Pages</div>
      <table className="pages-table">
        <thead>
          <tr>
            <th>Path</th>
            <th>Views</th>
            <th className="bar-col"></th>
          </tr>
        </thead>
        <tbody>
          {pages.map((page) => (
            <tr key={page.path}>
              <td className="page-path">{page.path}</td>
              <td className="page-views">{page.views.toLocaleString()}</td>
              <td className="bar-col">
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${(page.views / max) * 100}%` }}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
