import { useNavigate } from "react-router-dom";
import "./ActivitiesPage.css";

function ActivitiesPage() {
  const navigate = useNavigate();

  return (
    <div className="activities-page">

      {/* =========================
          HEADER
      ========================= */}

      <header className="nav-bar">

        <h1
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          AI CityServe
        </h1>

        <nav className="nav-links">

          <span
            onClick={() => navigate("/")}
            style={{ cursor: "pointer" }}
          >
            Home
          </span>

          <span
            onClick={() => navigate("/get-to-know")}
            style={{ cursor: "pointer" }}
          >
            GetToKnow
          </span>

          <span
            onClick={() => navigate("/activities")}
            style={{ cursor: "pointer" }}
          >
            Activities
          </span>

        </nav>

      </header>


      {/* =========================
          MAIN CONTENT
      ========================= */}

      <main className="content">

        {/* Hero Section */}

        <section className="hero-section">

          <span className="hero-label">
            AI CITYSERVE
          </span>

          <h2>
            Intelligent Traffic Monitoring Activities
            
            
          </h2>

          <p>
            Explore how AI CityServe monitors vehicle movement,
            analyzes traffic conditions, and supports faster
            traffic management.
          </p>

        </section>


        {/* =========================
            MONITORING ACTIVITIES
        ========================= */}

        <section className="activities-section">

         

          <div className="activities-grid">

            {/* Card 1 */}

            <div className="activity-card">

              <div className="activity-icon">
                📍
              </div>

              <h4>
                GPS Monitoring
              </h4>

              <p>
                Collects GPS location information from users to
                monitor vehicle movement across the road network.
              </p>

            </div>


            {/* Card 2 */}

            <div className="activity-card">

              <div className="activity-icon">
                🚗
              </div>

              <h4>
                Vehicle Tracking
              </h4>

              <p>
                Observes vehicle movement and routes to understand
                traffic activity in monitored areas.
              </p>

            </div>


            {/* Card 3 */}

            <div className="activity-card">

              <div className="activity-icon">
                🧠
              </div>

              <h4>
                Traffic Analysis
              </h4>

              <p>
                Analyzes mobility information to identify changing
                traffic conditions and road activity.
              </p>

            </div>


            {/* Card 4 */}

            <div className="activity-card">

              <div className="activity-icon">
                🚦
              </div>

              <h4>
                Congestion Detection
              </h4>

              <p>
                Identifies areas where vehicle movement indicates
                possible traffic congestion.
              </p>

            </div>


            {/* Card 5 */}

            <div className="activity-card">

              <div className="activity-icon">
                🗺️
              </div>

              <h4>
                Live Traffic Visualization
              </h4>

              <p>
                Displays traffic conditions on an interactive map
                to make road activity easier to understand.
              </p>

            </div>


            {/* Card 6 */}

            <div className="activity-card">

              <div className="activity-icon">
                👮
              </div>

              <h4>
                Traffic Police Alert
              </h4>

              <p>
                Identifies the nearest traffic police station and
                simulates an alert when congestion is detected.
              </p>

            </div>

          </div>

        </section>


        {/* =========================
            HOW IT WORKS
        ========================= */}

        <section className="process-section">

          <div className="section-heading">

            <span>HOW IT WORKS</span>

            <h3>
              From Location Data to Traffic Alert
            </h3>

            <p>
              The system follows a simple monitoring pipeline to
              convert GPS mobility information into useful traffic insights.
            </p>

          </div>


          <div className="process-flow">

            <div className="process-item">

              <div className="process-number">
                01
              </div>

              <h4>
                GPS Collection
              </h4>

              <p>
                User location data is collected through GPS.
              </p>

            </div>


            <div className="process-line"></div>


            <div className="process-item">

              <div className="process-number">
                02
              </div>

              <h4>
                Data Analysis
              </h4>

              <p>
                Mobility information is processed and analyzed.
              </p>

            </div>


            <div className="process-line"></div>


            <div className="process-item">

              <div className="process-number">
                03
              </div>

              <h4>
                Congestion Detection
              </h4>

              <p>
                Traffic conditions are evaluated to identify congestion.
              </p>

            </div>


            <div className="process-line"></div>


            <div className="process-item">

              <div className="process-number">
                04
              </div>

              <h4>
                Police Alert
              </h4>

              <p>
                The nearest traffic police station is notified through
                a simulated alert.
              </p>

            </div>

          </div>

        </section>


        {/* =========================
            CTA
        ========================= */}

        <section className="cta-section">

          <h3>
            Explore the Traffic Dashboard
          </h3>

          <p>
            View live traffic activity, vehicle movement,
            congestion information and monitoring insights.
          </p>

          <button
            onClick={() => navigate("/dashboard")}
          >
            Open Dashboard
          </button>

        </section>

      </main>


      {/* =========================
          FOOTER
      ========================= */}

      <footer className="footer">

        <p>
          © 2026 AI CityServe. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default ActivitiesPage;
