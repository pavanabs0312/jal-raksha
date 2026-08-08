import { useEffect, useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadReports = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://jal-raksha.onrender.com/api/reports");

      if (!response.ok) {
        throw new Error("Failed to load reports");
      }

      const data = await response.json();

      setReports(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Unable to connect to the backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  const getRiskLevel = (report) => {
    return (
      report.risk_level ||
      report.riskLevel ||
      "Pending"
    );
  };

  const getSeverity = (report) => {
    return report.severity || "Not specified";
  };

  const totalReports = reports.length;

  const lowRisk = reports.filter(
    (report) => getRiskLevel(report).toLowerCase() === "low"
  ).length;

  const mediumRisk = reports.filter(
    (report) => getRiskLevel(report).toLowerCase() === "medium"
  ).length;

  const highRisk = reports.filter(
    (report) => getRiskLevel(report).toLowerCase() === "high"
  ).length;

  const criticalRisk = reports.filter(
    (report) => getRiskLevel(report).toLowerCase() === "critical"
  ).length;

  const filteredReports =
    filter === "All"
      ? reports
      : reports.filter(
          (report) =>
            getRiskLevel(report).toLowerCase() ===
            filter.toLowerCase()
        );

  return (
    <div className="dashboard">

      {/* HEADER */}

      <div className="dashboard-header">

        <div>
          <p className="dashboard-label">
            AUTHORITY MONITORING SYSTEM
          </p>

          <h1>JAL-RAKSHA</h1>

          <p className="dashboard-subtitle">
            Community Health Risk Monitoring Dashboard
          </p>
        </div>

        <button
          type="button"
          className="refresh-btn"
          onClick={loadReports}
        >
          ↻ Refresh Reports
        </button>

      </div>


      {/* ERROR */}

      {error && (
        <div className="dashboard-error">
          ⚠️ {error}
        </div>
      )}


      {/* STATISTICS */}

      <div className="stats-grid">

        <div className="stat-card">
          <div className="stat-icon blue">
            📊
          </div>

          <div>
            <p>Total Reports</p>
            <h2>{totalReports}</h2>
          </div>
        </div>


        <div className="stat-card">
          <div className="stat-icon green">
            🟢
          </div>

          <div>
            <p>Low Risk</p>
            <h2>{lowRisk}</h2>
          </div>
        </div>


        <div className="stat-card">
          <div className="stat-icon yellow">
            🟡
          </div>

          <div>
            <p>Medium Risk</p>
            <h2>{mediumRisk}</h2>
          </div>
        </div>


        <div className="stat-card">
          <div className="stat-icon orange">
            🟠
          </div>

          <div>
            <p>High Risk</p>
            <h2>{highRisk}</h2>
          </div>
        </div>


        <div className="stat-card">
          <div className="stat-icon red">
            🔴
          </div>

          <div>
            <p>Critical</p>
            <h2>{criticalRisk}</h2>
          </div>
        </div>

      </div>

       {/* ================= LIVE ALERTS ================= */}

{(criticalRisk > 0 || highRisk > 0) && (
  <div className="alerts-section">

    <div className="alerts-header">
      <div>
        <p className="section-label">LIVE HEALTH ALERTS</p>
        <h2>⚠️ Attention Required</h2>
      </div>
    </div>

    <div className="alerts-list">

      {reports
        .filter((report) => {
          const risk = getRiskLevel(report).toLowerCase();
          return risk === "critical" || risk === "high";
        })
        .map((report, index) => {

          const risk = getRiskLevel(report);
          const isCritical = risk.toLowerCase() === "critical";

          return (
            <div
              className={`alert-card ${
                isCritical ? "critical-alert" : "high-alert"
              }`}
              key={report.id || `alert-${index}`}
            >

              <div className="alert-icon">
                {isCritical ? "🚨" : "⚠️"}
              </div>

              <div className="alert-content">

                <div className="alert-title-row">

                  <h3>
                    {isCritical
                      ? "Critical Health Alert"
                      : "High Risk Health Alert"}
                  </h3>

                  <span className="alert-risk">
                    {risk}
                  </span>

                </div>

                <p>
                  <strong>
                    {report.issue_type ||
                      report.issueType ||
                      "Health Issue"}
                  </strong>
                </p>

                <p className="alert-location">
                  📍 {report.location || "Location not provided"}
                </p>

                <p className="alert-description">
                  {report.description ||
                    "No description provided."}
                </p>

              </div>

              <div className="alert-score">
                <span>Risk Score</span>
                <strong>
                  {report.risk_score ?? "—"}
                </strong>
              </div>

            </div>
          );
        })}

    </div>

  </div>
)}
      {/* ================= COMMUNITY RISK MAP ================= */}

<div className="risk-map-section">

  <div className="risk-map-header">
    <div>
      <p className="section-label">COMMUNITY RISK MONITORING</p>
      <h2>📍 Location Risk Overview</h2>
      <p>
        Monitor reported health risks across different communities.
      </p>
    </div>
  </div>

  <div className="location-grid">

    {Object.entries(
      reports.reduce((locations, report) => {
        const location = report.location || "Unknown Location";
        const risk = getRiskLevel(report);

        if (!locations[location]) {
          locations[location] = {
            count: 0,
            risks: []
          };
        }

        locations[location].count += 1;
        locations[location].risks.push(risk);

        return locations;
      }, {})
    ).map(([location, data]) => {

      let highestRisk = "Low";

      if (
        data.risks.some(
          (risk) => risk.toLowerCase() === "critical"
        )
      ) {
        highestRisk = "Critical";
      } else if (
        data.risks.some(
          (risk) => risk.toLowerCase() === "high"
        )
      ) {
        highestRisk = "High";
      } else if (
        data.risks.some(
          (risk) => risk.toLowerCase() === "medium"
        )
      ) {
        highestRisk = "Medium";
      }

      return (
        <div
          className={`location-card ${highestRisk.toLowerCase()}`}
          key={location}
        >

          <div className="location-icon">
            📍
          </div>

          <div className="location-info">

            <h3>
              {location}
            </h3>

            <p>
              {data.count} report
              {data.count !== 1 ? "s" : ""}
            </p>

          </div>

          <div className="location-risk">

            <span>
              Highest Risk
            </span>

            <strong>
              {highestRisk}
            </strong>

          </div>

        </div>
      );
    })}

  </div>

  {reports.length === 0 && (
    <div className="map-empty">
      <div>📍</div>
      <h3>No location data yet</h3>
      <p>
        Community locations will appear here after reports are submitted.
      </p>
    </div>
  )}

</div>
      {/* ================= HEALTH ANALYTICS ================= */}

<div className="analytics-section">

  <div className="analytics-header">
    <div>
      <p className="section-label">HEALTH ANALYTICS</p>
      <h2>Community Health Insights</h2>
    </div>
  </div>

  <div className="analytics-grid">

    <div className="analytics-card">

      <h3>Health Issues</h3>

      {[
        "Fever",
        "Waterborne Disease",
        "Respiratory Problem",
        "Food Poisoning",
        "Infection"
      ].map((issue) => {

        const count = reports.filter(
          (report) =>
            (report.issue_type || report.issueType) === issue
        ).length;

        const percentage =
          totalReports > 0
            ? Math.round((count / totalReports) * 100)
            : 0;

        return (
          <div className="analytics-row" key={issue}>

            <div className="analytics-row-top">
              <span>{issue}</span>
              <strong>{count}</strong>
            </div>

            <div className="analytics-bar">
              <div
                className="analytics-bar-fill"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>

          </div>
        );
      })}

    </div>


    <div className="analytics-card">

      <h3>Risk Distribution</h3>

      {[
        ["Low", lowRisk],
        ["Medium", mediumRisk],
        ["High", highRisk],
        ["Critical", criticalRisk]
      ].map(([risk, count]) => {

        const percentage =
          totalReports > 0
            ? Math.round((count / totalReports) * 100)
            : 0;

        return (
          <div className="analytics-row" key={risk}>

            <div className="analytics-row-top">
              <span>{risk}</span>
              <strong>{count}</strong>
            </div>

            <div className={`analytics-bar risk-${risk.toLowerCase()}`}>
              <div
                className="analytics-bar-fill"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>

          </div>
        );
      })}

    </div>

  </div>

</div>

      {/* REPORT SECTION */}

      <div className="reports-section">

        <div className="reports-heading">

          <div>
            <p className="section-label">
              LIVE COMMUNITY DATA
            </p>

            <h2>Recent Health Reports</h2>
          </div>


          <div className="filter-buttons">

            <button
              type="button"
              className={filter === "All" ? "active" : ""}
              onClick={() => setFilter("All")}
            >
              All
            </button>

            <button
              type="button"
              className={filter === "Low" ? "active" : ""}
              onClick={() => setFilter("Low")}
            >
              Low
            </button>

            <button
              type="button"
              className={filter === "Medium" ? "active" : ""}
              onClick={() => setFilter("Medium")}
            >
              Medium
            </button>

            <button
              type="button"
              className={filter === "High" ? "active" : ""}
              onClick={() => setFilter("High")}
            >
              High
            </button>

            <button
              type="button"
              className={filter === "Critical" ? "active" : ""}
              onClick={() => setFilter("Critical")}
            >
              Critical
            </button>

          </div>

        </div>


        {/* LOADING */}

        {loading && (
          <div className="empty-state">
            <div className="loading-icon">
              ⟳
            </div>

            <h3>Loading reports...</h3>

            <p>
              Fetching the latest community health data.
            </p>
          </div>
        )}


        {/* NO REPORTS */}

        {!loading && filteredReports.length === 0 && (
          <div className="empty-state">

            <div className="empty-icon">
              📋
            </div>

            <h3>
              No reports found
            </h3>

            <p>
              There are no reports matching the selected filter.
            </p>

          </div>
        )}


        {/* REPORT CARDS */}

        {!loading && filteredReports.length > 0 && (

          <div className="reports-list">

            {filteredReports.map((report, index) => {

              const riskLevel = getRiskLevel(report);

              return (
                <div
                  className="report-card"
                  key={report.id || index}
                >

                  <div className="report-main">

                    <div className="report-title-row">

                      <h3>
                        {report.issue_type ||
                          report.issueType ||
                          "Health Issue"}
                      </h3>

                      <span
                        className={`risk-badge ${riskLevel.toLowerCase()}`}
                      >
                        {riskLevel}
                      </span>

                    </div>


                    <p className="location">
                      📍 {report.location || "Location not provided"}
                    </p>


                    <p className="description">
                      {report.description ||
                        "No description provided."}
                    </p>

                  </div>


                  <div className="report-details">

                    <div className="detail-item">

                      <span>
                        Severity
                      </span>

                      <strong>
                        {getSeverity(report)}
                      </strong>

                    </div>


                    <div className="detail-item">

                      <span>
                        Risk Score
                      </span>

                      <strong>
                        {report.risk_score ?? "—"}
                      </strong>

                    </div>


                    <div className="detail-item">

                      <span>
                        Reporter
                      </span>

                      <strong>
                        {report.name || "Anonymous"}
                      </strong>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>

    </div>
  );
}

export default Dashboard;