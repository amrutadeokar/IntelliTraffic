import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HelpPage.css";

function HelpPage() {
  const navigate = useNavigate();
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      q: "How does the traffic monitoring system work?",
      a: "AI CityServe uses GPS-based mobility information to monitor vehicle movement and analyze traffic conditions in monitored areas."
    },
    {
      q: "What information is collected through GPS?",
      a: "The system uses location information such as latitude, longitude and GPS accuracy to understand vehicle movement and traffic activity."
    },
    {
      q: "How is traffic congestion detected?",
      a: "The system analyzes vehicle movement and the number of vehicles within monitored road areas. Increased vehicle concentration and reduced movement can indicate possible congestion."
    },
    {
      q: "What happens when congestion is detected?",
      a: "When congestion is identified, the system determines the relevant road area and can simulate an alert to the nearest traffic police station."
    },
    {
      q: "What is shown on the traffic dashboard?",
      a: "The dashboard provides traffic monitoring information such as GPS status, vehicle movement, traffic conditions, road visualization and monitoring status."
    },
    {
      q: "Is the traffic police notification real?",
      a: "The traffic police notification in this project is simulated for demonstration purposes. It represents how a real traffic alert workflow could operate."
    },
    {
      q: "What does the vehicle simulation represent?",
      a: "The vehicle simulation represents multiple vehicles moving through mapped routes. It is used to demonstrate traffic monitoring, movement analysis and congestion detection."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="help-page">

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

          <span onClick={() => navigate("/announcements")}>
            Updates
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
          Help & Support
        </h2>

        <p>
          Learn how the AI CityServe traffic monitoring
          system works and understand its key features.
        </p>

      </section>


      {/* =========================
          QUICK ACCESS
      ========================= */}

      <section className="quick-actions">

        <div className="section-heading">

          <span>
            QUICK ACCESS
          </span>


        </div>


        <div className="action-grid">

          <div
            className="action-card"
            onClick={() => navigate("/dashboard")}
          >

            <div className="action-icon">
              📊
            </div>

            <h4>
              Traffic Dashboard
            </h4>

            <p>
              View traffic monitoring information,
              vehicle movement and road conditions.
            </p>

            <span className="action-link">
              Open Dashboard →
            </span>

          </div>


          <div
            className="action-card"
            onClick={() => navigate("/activities")}
          >

            <div className="action-icon">
              🚦
            </div>

            <h4>
              Monitoring Activities
            </h4>

            <p>
              Learn about GPS monitoring, congestion
              detection and traffic analysis.
            </p>

            <span className="action-link">
              View Activities →
            </span>

          </div>


          <div
            className="action-card"
            onClick={() => navigate("/announcements")}
          >

            <div className="action-icon">
              🔔
            </div>

            <h4>
              Traffic Updates
            </h4>

            <p>
              Check important traffic monitoring events,
              alerts and system updates.
            </p>

            <span className="action-link">
              View Updates →
            </span>

          </div>

        </div>

      </section>


      {/* =========================
          SYSTEM GUIDE
      ========================= */}

      <section className="guide-section">

        <div className="section-heading">

          <span>
            SYSTEM GUIDE
          </span>

          <h3>
            Understanding Traffic Monitoring
          </h3>

          <p>
            The system follows a simple process to convert
            GPS mobility data into useful traffic insights.
          </p>

        </div>


        <div className="guide-grid">

          <div className="guide-card">

            <div className="guide-number">
              01
            </div>

            <h4>
              GPS Location
            </h4>

            <p>
              The system receives GPS-based location
              information from monitored users.
            </p>

          </div>


          <div className="guide-card">

            <div className="guide-number">
              02
            </div>

            <h4>
              Vehicle Movement
            </h4>

            <p>
              Vehicle locations and movement patterns
              are observed across mapped routes.
            </p>

          </div>


          <div className="guide-card">

            <div className="guide-number">
              03
            </div>

            <h4>
              Traffic Analysis
            </h4>

            <p>
              Mobility information is analyzed to identify
              changing traffic conditions.
            </p>

          </div>


          <div className="guide-card">

            <div className="guide-number">
              04
            </div>

            <h4>
              Alert Generation
            </h4>

            <p>
              Possible congestion can trigger a simulated
              traffic police notification.
            </p>

          </div>

        </div>

      </section>


      {/* =========================
          FAQ
      ========================= */}

      <section className="faq">

        <div className="section-heading">

          <span>
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h3>
            Smart Help Center
          </h3>

          <p>
            Find answers to common questions about
            the traffic monitoring system.
          </p>

        </div>


        <div className="faq-list">

          {faqs.map((item, index) => (

            <div
              key={index}
              className={`faq-item ${
                openFAQ === index ? "active" : ""
              }`}
              onClick={() => toggleFAQ(index)}
            >

              <div className="faq-question">

                <span>
                  {item.q}
                </span>

                <span
                  className={`arrow ${
                    openFAQ === index ? "open" : ""
                  }`}
                >
                  ⌄
                </span>

              </div>


              <div className="faq-answer">

                <p>
                  {item.a}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* =========================
          FOOTER
      ========================= */}

      <footer className="footer">

        <p>
          © 2026 AI CityServe
        </p>

      </footer>

    </div>
  );
}

export default HelpPage;