import { useState } from "react";
import "./App.css";
import Dashboard from "./Dashboard";

function App() {
  const [page, setPage] = useState("home");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    location: "",
    issueType: "",
    severity: "",
    description: "",
  });

  // LOGIN
  const handleLogin = (event) => {
    event.preventDefault();

    if (
      username === "authority" &&
      password === "jalraksha123"
    ) {
      setLoginError("");
      setPage("dashboard");
    } else {
      setLoginError("Invalid username or password");
    }
  };

  // LOGOUT
  const handleLogout = () => {
    setUsername("");
    setPassword("");
    setLoginError("");
    setPage("home");
  };

  // FORM INPUT
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // SUBMIT REPORT
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/reports",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit report");
      }

      setSubmitted(true);

      setFormData({
        name: "",
        mobile: "",
        location: "",
        issueType: "",
        severity: "",
        description: "",
      });

      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.log(error);
      alert("Failed to submit report");
    }
  };

  // OPEN REPORT FORM
  const openReportForm = () => {
    setShowForm(true);

    setTimeout(() => {
      const reportSection = document.getElementById("report");

      if (reportSection) {
        reportSection.scrollIntoView({
          behavior: "smooth",
        });
      }
    }, 100);
  };

  // =========================
  // AUTHORITY DASHBOARD
  // =========================

 if (page === "dashboard") {
  return (
    <div className="app">

      <div className="authority-bar">

        <div>
          <strong>🛡️ JAL-RAKSHA</strong>
          <span>Authority Panel</span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

      <Dashboard />

    </div>
  );
}

  // =========================
  // LOGIN PAGE
  // =========================

  if (page === "login") {
    return (
      <div className="app">

        <nav className="navbar">

          <div className="logo">
            JAL-RAKSHA
          </div>

          <button
            type="button"
            className="login-btn"
            onClick={() => setPage("home")}
          >
            Home
          </button>

        </nav>

        <section className="login-section">

          <div className="login-card">

            <div className="login-icon">
              🔐
            </div>

            <p className="small-heading">
              AUTHORITY ACCESS
            </p>

            <h2>
              Authority Login
            </h2>

            <p className="login-description">
              Login to access the JAL-RAKSHA
              monitoring dashboard.
            </p>

            <form onSubmit={handleLogin}>

              <div className="form-group">

                <label>
                  Username
                </label>

                <input
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  onChange={(event) =>
                    setUsername(event.target.value)
                  }
                  required
                />

              </div>

              <div className="form-group">

                <label>
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  required
                />

              </div>

              {loginError && (
                <p className="login-error">
                  {loginError}
                </p>
              )}

              <button
                type="submit"
                className="login-submit"
              >
                Login to Dashboard
              </button>

            </form>

            <button
              type="button"
              className="back-btn"
              onClick={() => setPage("home")}
            >
              ← Back to Home
            </button>

          </div>

        </section>

      </div>
    );
  }

  // =========================
  // HOME PAGE
  // =========================

  return (
    <div className="app">

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">
          JAL-RAKSHA
        </div>

        <div className="nav-links">

          <a href="#home">
            Home
          </a>

          <a href="#about">
            About
          </a>

          <a href="#how-it-works">
            How It Works
          </a>

          <button
            type="button"
            className="login-btn"
            onClick={() => {
              setLoginError("");
              setPage("login");
            }}
          >
            Authority Login
          </button>

        </div>

      </nav>


      {/* HERO */}

      <section
        id="home"
        className="hero"
      >

        <div className="hero-content">

          <p className="small-heading">
            SMART COMMUNITY HEALTH MONITORING
          </p>

          <h1>
            Early Warning.
            <br />
            Safer Communities.
          </h1>

          <p className="hero-description">
            JAL-RAKSHA helps monitor community health
            information, identify potential risks early,
            and support timely action.
          </p>

          <button
            type="button"
            className="primary-btn"
            onClick={openReportForm}
          >
            Report a Health Issue
          </button>

        </div>

      </section>


      {/* ABOUT */}

      <section
        id="about"
        className="about section"
      >

        <div className="section-heading">

          <p>
            ABOUT JAL-RAKSHA
          </p>

          <h2>
            Turning Community Reports Into
            <span> Early Action</span>
          </h2>

        </div>

        <div className="about-grid">

          <div className="about-card">

            <div className="card-number">
              01
            </div>

            <h3>
              Community Reporting
            </h3>

            <p>
              Citizens can report health-related
              issues occurring in their local
              communities.
            </p>

          </div>

          <div className="about-card">

            <div className="card-number">
              02
            </div>

            <h3>
              Early Detection
            </h3>

            <p>
              Reported information can be analyzed
              to identify possible health risks
              and unusual patterns.
            </p>

          </div>

          <div className="about-card">

            <div className="card-number">
              03
            </div>

            <h3>
              Timely Response
            </h3>

            <p>
              Potential high-risk situations can
              be highlighted so authorities can
              take action.
            </p>

          </div>

        </div>

      </section>


      {/* HOW IT WORKS */}

      <section
        id="how-it-works"
        className="how-section section"
      >

        <div className="section-heading">

          <p>
            HOW IT WORKS
          </p>

          <h2>
            From Report to Action
          </h2>

        </div>

        <div className="steps">

          <div className="step-card">

            <span>
              01
            </span>

            <h3>
              Report
            </h3>

            <p>
              Citizens submit relevant community
              health information.
            </p>

          </div>

          <div className="step-card">

            <span>
              02
            </span>

            <h3>
              Analyze
            </h3>

            <p>
              The system analyzes reports and
              identifies possible risks.
            </p>

          </div>

          <div className="step-card">

            <span>
              03
            </span>

            <h3>
              Early Warning
            </h3>

            <p>
              High-risk areas are highlighted
              for authority review.
            </p>

          </div>

          <div className="step-card">

            <span>
              04
            </span>

            <h3>
              Take Action
            </h3>

            <p>
              Authorities can investigate
              and respond.
            </p>

          </div>

        </div>

      </section>


      {/* REPORT */}

      <section
        id="report"
        className="report-section section"
      >

        <div className="report-container">

          <div className="report-intro">

            <p className="small-heading">
              REPORT A HEALTH ISSUE
            </p>

            <h2>
              Tell Us What Is Happening
            </h2>

            <p>
              Share information about a health
              concern in your community.
            </p>

          </div>


          {!showForm && (

            <button
              type="button"
              className="primary-btn report-open-btn"
              onClick={() => setShowForm(true)}
            >
              Open Health Report Form
            </button>

          )}


          {showForm && (

            <div className="form-card">

              <h3>
                Community Health Report
              </h3>

              <p className="form-subtitle">
                Please provide accurate information.
              </p>

              <form onSubmit={handleSubmit}>

                <div className="form-group">

                  <label>
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="form-group">

                  <label>
                    Mobile Number
                  </label>

                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Enter mobile number"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="form-group">

                  <label>
                    Location
                  </label>

                  <input
                    type="text"
                    name="location"
                    placeholder="Village / Area / City"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="form-group">

                  <label>
                    Health Issue Type
                  </label>

                  <select
                    name="issueType"
                    value={formData.issueType}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select health issue
                    </option>

                    <option value="Fever">
                      Fever
                    </option>

                    <option value="Waterborne Disease">
                      Waterborne Disease
                    </option>

                    <option value="Respiratory Problem">
                      Respiratory Problem
                    </option>

                    <option value="Food Poisoning">
                      Food Poisoning
                    </option>

                    <option value="Infection">
                      Infection
                    </option>

                    <option value="Other">
                      Other
                    </option>

                  </select>

                </div>


                <div className="form-group">

                  <label>
                    Severity
                  </label>

                  <select
                    name="severity"
                    value={formData.severity}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select severity
                    </option>

                    <option value="Low">
                      Low
                    </option>

                    <option value="Medium">
                      Medium
                    </option>

                    <option value="High">
                      High
                    </option>

                    <option value="Critical">
                      Critical
                    </option>

                  </select>

                </div>


                <div className="form-group">

                  <label>
                    Description
                  </label>

                  <textarea
                    name="description"
                    placeholder="Describe what is happening..."
                    value={formData.description}
                    onChange={handleChange}
                    rows="5"
                    required
                  ></textarea>

                </div>


                <button
                  type="submit"
                  className="submit-btn"
                >
                  Submit Health Report
                </button>

              </form>


              {submitted && (

                <div className="success-message">

                  <div className="success-icon">
                    ✓
                  </div>

                  <div>

                    <strong>
                      Report Submitted Successfully!
                    </strong>

                    <p>
                      Your report has been received.
                    </p>

                  </div>

                </div>

              )}

            </div>

          )}

        </div>

      </section>


      {/* FUTURE FEATURES */}

      <section className="future-section section">

        <div className="section-heading">

          <p>
            FUTURE SYSTEM
          </p>

          <h2>
            Built for Smarter Community Health
          </h2>

        </div>

        <div className="future-grid">

          <div className="future-card">

            <div className="future-icon">
              AI
            </div>

            <h3>
              AI Risk Analysis
            </h3>

            <p>
              Analyze reports and identify
              unusual health patterns.
            </p>

          </div>


          <div className="future-card">

            <div className="future-icon">
              ⚠
            </div>

            <h3>
              Early Warning
            </h3>

            <p>
              Generate early warnings for
              high-risk situations.
            </p>

          </div>


          <div className="future-card">

            <div className="future-icon">
              📊
            </div>

            <h3>
              Health Dashboard
            </h3>

            <p>
              Authorities can monitor reports,
              trends and risk levels.
            </p>

          </div>


          <div className="future-card">

            <div className="future-icon">
              📍
            </div>

            <h3>
              Risk Mapping
            </h3>

            <p>
              Identify affected areas using
              geographic visualization.
            </p>

          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer>

        <h3>
          JAL-RAKSHA
        </h3>

        <p>
          Smart Community Health Monitoring
          & Early Warning
        </p>

        <p className="copyright">
          © 2026 JAL-RAKSHA. Built for Smart India Hackathon.
        </p>

      </footer>

    </div>
  );
}

export default App;