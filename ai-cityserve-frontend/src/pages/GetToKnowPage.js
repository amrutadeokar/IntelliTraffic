import { useNavigate } from "react-router-dom";
import "./GetToKnowPage.css";

function GetToKnowPage() {
  const navigate = useNavigate();

  return (
    <div className="gettoknow-page">

      {/* Header / Navigation */}
      <header className="nav-bar">
        <h1 onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          AI CityServe
        </h1>

        <nav className="nav-links">
          <span onClick={() => navigate("/")}>
            Home
          </span>

          <span onClick={() => navigate("/get-to-know")}>
            Get To Know
          </span>

          <span onClick={() => navigate("/dashboard")}>
            Dashboard
          </span>
        </nav>
      </header>


      <main className="content">

        {/* Hero Section */}
        <section className="hero-section">

          <div className="hero-content">

            <div className="hero-badge">
              SMART TRAFFIC MONITORING
            </div>

            <h2>
              Intelligent Traffic Monitoring System
              
              
            </h2>

            <p>
              AI CityServe uses GPS mobility data and intelligent traffic
              analysis to monitor vehicle movement, identify congestion,
              and support faster traffic management.
            </p>

            <button
              className="hero-button"
              onClick={() => navigate("/dashboard")}
            >
              Explore Dashboard
            </button>

          </div>

        </section>


        {/* About Project */}
        <section className="about-section">
          <div className="innovation-grid">

            <div className="innovation-card">

              <div className="innovation-icon">
                📍
              </div>

              <h4>
                GPS Mobility Data
              </h4>

              <p>
                Collects location information from participating users
                to understand vehicle movement and traffic conditions.
              </p>

            </div>


            <div className="innovation-card">

              <div className="innovation-icon">
                🚦
              </div>

              <h4>
                Traffic Monitoring
              </h4>

              <p>
                Continuously monitors vehicle movement and road conditions
                to identify changing traffic situations.
              </p>

            </div>


            <div className="innovation-card">

              <div className="innovation-icon">
                🧠
              </div>

              <h4>
                Traffic Analysis
              </h4>

              <p>
                Analyzes mobility information to identify areas where
                traffic congestion may be developing.
              </p>

            </div>


            <div className="innovation-card">

              <div className="innovation-icon">
                👮
              </div>

              <h4>
                Traffic Police Alerts
              </h4>

              <p>
                Identifies the nearest traffic police station and
                simulates an alert when congestion is detected.
              </p>

            </div>

          </div>

        </section>


        {/* How It Works */}
        <section className="workflow-section">

          <div className="section-heading">

            <span>HOW IT WORKS</span>

            <h3>
              From GPS Data to Traffic Alert
            </h3>

            <p>
              The system follows a connected workflow to monitor traffic
              and provide actionable information.
            </p>

          </div>


          <div className="workflow-container">

            <div className="workflow-step">

              <div className="step-number">
                01
              </div>

              <div>
                <h4>
                  Collect Location Data
                </h4>

                <p>
                  GPS location information is collected from users who
                  enable location monitoring.
                </p>
              </div>

            </div>


            <div className="workflow-line"></div>


            <div className="workflow-step">

              <div className="step-number">
                02
              </div>

              <div>
                <h4>
                  Monitor Vehicle Movement
                </h4>

                <p>
                  The system observes the movement and distribution of
                  vehicles within monitored areas.
                </p>
              </div>

            </div>


            <div className="workflow-line"></div>


            <div className="workflow-step">

              <div className="step-number">
                03
              </div>

              <div>
                <h4>
                  Detect Congestion
                </h4>

                <p>
                  Traffic conditions are analyzed to identify areas
                  experiencing congestion.
                </p>
              </div>

            </div>


            <div className="workflow-line"></div>


            <div className="workflow-step">

              <div className="step-number">
                04
              </div>

              <div>
                <h4>
                  Notify Traffic Authorities
                </h4>

                <p>
                  The nearest traffic police station can be identified
                  and an alert is simulated on the police dashboard.
                </p>
              </div>

            </div>

          </div>

        </section>


        {/* Traffic Dashboard Section */}
        <section className="dashboard-section">

          <div className="dashboard-content">

            <div className="dashboard-text">

              <span>
                TRAFFIC DASHBOARD
              </span>

              <h3>
                Monitor Traffic Conditions
                <br />
                <strong>In Real Time</strong>
              </h3>

              <p>
                The traffic monitoring dashboard provides a centralized
                view of GPS status, vehicle movement, location information,
                traffic conditions, and monitoring status.
              </p>


              <div className="dashboard-points">

                <div>
                  <span>✓</span>
                  <p>
                    Live GPS monitoring
                  </p>
                </div>

                <div>
                  <span>✓</span>
                  <p>
                    Current location information
                  </p>
                </div>

                <div>
                  <span>✓</span>
                  <p>
                    Traffic condition monitoring
                  </p>
                </div>

                <div>
                  <span>✓</span>
                  <p>
                    Traffic alert simulation
                  </p>
                </div>

              </div>

            </div>


            <div className="dashboard-visual">

              <div className="dashboard-card">

                <div className="dashboard-card-header">
                  <span>
                    Traffic Monitoring
                  </span>

                  <span className="live-status">
                    ● LIVE
                  </span>
                </div>


                <div className="monitor-row">
                  <span>GPS Status</span>
                  <strong>Active</strong>
                </div>

                <div className="monitor-row">
                  <span>Monitoring</span>
                  <strong>Active</strong>
                </div>

                <div className="monitor-row">
                  <span>Vehicle Movement</span>
                  <strong>Tracking</strong>
                </div>

                <div className="monitor-row">
                  <span>Traffic Status</span>
                  <strong>Monitoring</strong>
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* Simulation Section */}
        <section className="simulation-section">

          <div className="section-heading">

            <span>TRAFFIC SIMULATION</span>

            <h3>
              Understand Traffic Movement
            </h3>

            <p>
              The project includes a traffic simulation environment that
              demonstrates vehicle movement and traffic conditions across
              connected roads.
            </p>

          </div>


          <div className="simulation-grid">

            <div className="simulation-card">
              <div>🚗</div>
              <h4>
                Vehicle Movement
              </h4>
              <p>
                Simulates vehicles moving through the road network and
                represents their movement over time.
              </p>
            </div>


            <div className="simulation-card">
              <div>🛣️</div>
              <h4>
                Road Network
              </h4>
              <p>
                Represents connected roads and routes used by vehicles
                during the traffic simulation.
              </p>
            </div>


            <div className="simulation-card">
              <div>⚠️</div>
              <h4>
                Congestion Detection
              </h4>
              <p>
                Demonstrates how increased vehicle concentration can
                indicate traffic congestion.
              </p>
            </div>

          </div>

        </section>


        {/* Key Benefits */}
        <section className="benefits-section">

          <div className="section-heading">

            <span>KEY BENEFITS</span>

            <h3>
              Why Smart Traffic Monitoring?
            </h3>

          </div>


          <div className="benefits-grid">

            <div className="benefit-card">
              <h4>
                Real-Time Awareness
              </h4>

              <p>
                Provides current traffic and location information to
                improve awareness of road conditions.
              </p>
            </div>


            <div className="benefit-card">
              <h4>
                Faster Response
              </h4>

              <p>
                Helps identify congestion and supports quicker response
                from traffic authorities.
              </p>
            </div>


            <div className="benefit-card">
              <h4>
                Data-Driven Monitoring
              </h4>

              <p>
                Uses GPS mobility information rather than relying only
                on manual traffic observation.
              </p>
            </div>


            <div className="benefit-card">
              <h4>
                Centralized Dashboard
              </h4>

              <p>
                Brings traffic monitoring information together in one
                digital dashboard.
              </p>
            </div>

          </div>

        </section>


        {/* CTA */}
        <section className="cta-section">

          <div className="cta-content">

            <span>
              AI CITYSERVE
            </span>

            <h3>
              Explore Smarter Traffic Management
            </h3>

            <p>
              Experience the traffic monitoring dashboard and explore
              how GPS-based mobility data can support smarter traffic
              management.
            </p>

            <button
              onClick={() => navigate("/dashboard")}
            >
              View Dashboard
            </button>

          </div>

        </section>

      </main>


      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 AI CityServe. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default GetToKnowPage;