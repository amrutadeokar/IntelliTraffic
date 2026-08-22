import { useNavigate } from "react-router-dom";
import "./AnnouncementsPage.css";

function AnnouncementsPage() {
  const navigate = useNavigate();

  const announcements = [
    {
      id: 1,
      title: "Traffic Congestion Detected",
      category: "Traffic Alert",
      date: "15 Aug 2026",
      isNew: true,
      description:
        "Increased vehicle activity has been detected in a monitored road segment. Traffic conditions are being analyzed in real time."
    },
    {
      id: 2,
      title: "Traffic Monitoring Active",
      category: "Monitoring",
      date: "15 Aug 2026",
      isNew: true,
      description:
        "GPS-based mobility monitoring is currently active and collecting vehicle movement information."
    },
    {
      id: 3,
      title: "Traffic Police Alert Generated",
      category: "Police Alert",
      date: "15 Aug 2026",
      isNew: false,
      description:
        "A simulated notification has been generated for the nearest traffic police station following congestion detection."
    },
    {
      id: 4,
      title: "Live Traffic Map Updated",
      category: "Map Update",
      date: "14 Aug 2026",
      isNew: false,
      description:
        "The traffic visualization has been updated with the latest monitored vehicle movement and road conditions."
    }
  ];

  return (
    <div className="announcements-page">

      {/* =========================
          HEADER
      ========================= */}

      <nav className="nav-bar">

        <h1
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          AI CityServe
        </h1>

        <div className="nav-links">

          <span onClick={() => navigate("/")}>
            Home
          </span>

          <span onClick={() => navigate("/get-to-know")}>
            GetToKnow
          </span>

          <span onClick={() => navigate("/activities")}>
            Activities
          </span>

        </div>

      </nav>


      {/* =========================
          HERO
      ========================= */}

      <section className="hero">

        <span className="hero-label">
          AI CITYSERVE
        </span>

        <h2>
          Traffic Monitoring Updates
        </h2>

        <p>
          Real-time traffic insights, monitoring updates and
          congestion alerts from the system.
        </p>

      </section>


      {/* =========================
          PRIORITY ALERT
      ========================= */}

      <section className="highlight">

        <div className="section-heading">

          <span>
            PRIORITY ALERT
          </span>


        </div>

        <div className="highlight-card">

          <div className="alert-icon">
            🚦
          </div>

          <div className="highlight-content">

            <div className="highlight-top">

              <h4>
                {announcements[0].title}
              </h4>

              <span className="priority-badge">
                HIGH PRIORITY
              </span>

            </div>

            <p>
              {announcements[0].description}
            </p>

            <span className="highlight-date">
              {announcements[0].date}
            </span>

          </div>

        </div>

      </section>


      {/* =========================
          UPDATES
      ========================= */}

      <section className="updates-section">

        <div className="section-heading">

          <span>
            SYSTEM UPDATES
          </span>

          <h3>
            Traffic Activity Feed
          </h3>

          <p>
            Stay informed about important traffic monitoring
            events and system activity.
          </p>

        </div>


        <div className="timeline">

          {announcements.map((item) => (

            <div
              key={item.id}
              className="timeline-item"
            >

              <div className="timeline-dot"></div>

              <div className="timeline-content">

                <div className="top-row">

                  <h4>
                    {item.title}
                  </h4>

                  {item.isNew && (
                    <span className="new-badge">
                      NEW
                    </span>
                  )}

                </div>

                <span className="category">
                  {item.category}
                </span>

                <p>
                  {item.description}
                </p>

                <small>
                  {item.date}
                </small>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* =========================
          DASHBOARD CTA
      ========================= */}

      <section className="dashboard-cta">

        <h3>
          Want to See Live Traffic?
        </h3>

        <p>
          Open the traffic monitoring dashboard to view
          vehicle movement, road conditions and monitoring insights.
        </p>

        <button
          onClick={() => navigate("/dashboard")}
        >
          Open Traffic Dashboard
        </button>

      </section>


      {/* =========================
          FOOTER
      ========================= */}

      <footer className="footer">

        <p>
          © 2026 AI CityServe
        </p>

        <div className="footer-links">

          <span onClick={() => navigate("/")}>
            Home
          </span>

          <span onClick={() => navigate("/get-to-know")}>
            About
          </span>

          <span onClick={() => navigate("/feedback")}>
            Feedback
          </span>

        </div>

      </footer>

    </div>
  );
}

export default AnnouncementsPage;