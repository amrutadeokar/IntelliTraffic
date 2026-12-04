// import { useEffect, useState, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import cityDataChart from "../assets/city-data-chart.png";
// import ChatBot from "./ChatBot/ChatBot";
// import "./Dashboard.css";


// function Dashboard() {
//   const navigate = useNavigate();
 
//   //  I added this now 
//   const [complaints, setComplaints] = useState([]);
//   const [showChat, setShowChat] = useState(false);
  
//   const [gpsStatus, setGpsStatus] = useState("Connecting...");
//   const [gpsEnabled, setGpsEnabled] = useState(false);
  
//   const [latitude, setLatitude] = useState(null);
//   const [longitude, setLongitude] = useState(null);
//   const [accuracy, setAccuracy] = useState(null);
  
//   const [lastUpdated, setLastUpdated] = useState("");
//   const [locationError, setLocationError] = useState("");
//   const [currentArea, setCurrentArea] = useState("Fetching...");
  

//   const [trafficDetected, setTrafficDetected] = useState(false);
//   const [activeUsers, setActiveUsers] = useState(0);
//   const [clusterCount, setClusterCount] = useState(0);

//   const addressFetched = useRef(false);


//   const token = localStorage.getItem("token");
//   console.log("TOKEN =", token);
//   const role = (localStorage.getItem("role") || "").toLowerCase();

//   useEffect(() => {
//     if (!token || role !== "user") {
//       navigate("/", { replace: true });
//       return;
//     }

//     const fetchComplaints = async () => {
//       try {
//         const res = await axios.get("http://127.0.0.1:8000/complaints/all", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setComplaints(res.data);
//       } catch {
//         alert("Failed to fetch complaints");
//       }
//     };

//     fetchComplaints();
//   }, [token, role, navigate]);

//   // I added this now
//   useEffect(() => {
//     if (!navigator.geolocation) {
//       setGpsStatus("Not Supported");
//       setLocationError("Geolocation is not supported by your browser.");
//       return;
//     }
  
//     const watchId = navigator.geolocation.watchPosition(
      
//       // I added this now 
//       (position) => {
//         const lat = position.coords.latitude;
//         const lon = position.coords.longitude;
//         const acc = position.coords.accuracy;

//         setLatitude(lat);
//         setLongitude(lon);
//         setAccuracy(acc);

//         setGpsEnabled(true);
// setGpsStatus("Connected");
// setLastUpdated(new Date().toLocaleTimeString());

// // Fetch address only once
// if (!addressFetched.current) {
//   addressFetched.current = true;
//   fetchAddress(lat, lon);
// }

// sendLocationToBackend(lat, lon, acc);
//       },
//       (error) => {
//         setGpsEnabled(false);
//         setGpsStatus("Permission Denied");
//         setLocationError(error.message);
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 10000,
//         maximumAge: 0,
//       }
//     );
  
//     // Stop watching when the component unmounts
//     return () => {
//       navigator.geolocation.clearWatch(watchId);
//     };
//   }, []);

//   const handleLogout = () => {
//     localStorage.clear();
//     navigate("/", { replace: true });
//   };

//   // I added this
//   const fetchAddress = async (lat, lon) => {
//     try {
//       const res = await axios.get(
//         `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&accept-language=en`
//       );
  
//       const address = res.data.address;
  
//       const area =
//         address.suburb ||
//         address.neighbourhood ||
//         address.village ||
//         address.town ||
//         address.city ||
//         "Unknown Area";
  
//       const city = address.city || address.town || "";
//       const state = address.state || "";
  
//       setCurrentArea(`${area}, ${city}, ${state}`);
//     } catch (err) {
//       console.error("Reverse geocoding failed:", err);
  
//       if (err.response?.status === 429) {
//           setCurrentArea("Location service busy");
//       } else {
//           setCurrentArea("Unable to fetch location");
//       }
//   }
//   };

//   // I added this now
//   const sendLocationToBackend = async (lat, lon, acc) => {
//     try {
//       await axios.post(
//         "http://127.0.0.1:8000/traffic/update-location",
//         {
//           latitude: lat,
//           longitude: lon,
//           accuracy: acc,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );
//     } catch (err) {
//       console.error("Failed to send location:", err);
//     }
//   };

//   const startSimulation = async () => {
//     try {
//       await axios.get(
//         "http://127.0.0.1:8000/traffic/simulate"
//       );
  
//       fetchTraffic();
  
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const fetchTraffic = async () => {
//     try {
//       const res = await axios.get(
//         "http://127.0.0.1:8000/traffic/detect"
//       );
  
//       setTrafficDetected(res.data.traffic_detected);
//       setActiveUsers(res.data.active_users);
//       setClusterCount(res.data.clusters.length);
  
//     } catch (err) {
//       console.error("Traffic detection failed:", err);
//     }
//   };

//   return (
//     <div className="dashboard">
//       {/* Topbar */}
//       <header className="topbar">
//         <h1>AI CityServe - User Dashboard</h1>
//         <div className="topbar-actions">
//           <button onClick={handleLogout} className="logout-btn">Logout</button>
//         </div>
//       </header>

//       <div className="dashboard-body">
//         {/* Sidebar */}
//         <aside className="sidebar">
//           <div className="sidebar-header"><h2>Menu</h2></div>
//           <nav className="sidebar-nav">
//             <button onClick={() => navigate("/dashboard")}>🏠 Dashboard</button>
//             <button onClick={() => navigate("/complaint")}>📝 File Complaint</button>
//             <button onClick={() => navigate("/mycomplaints")}>📋 My Complaints</button>
//             <button onClick={() => navigate("/profile")}>👤 Profile</button>
//             <button onClick={() => navigate("/settings")}>⚙️ Settings</button>
//             <button onClick={() => navigate("/help")}>❓ Help</button>
//             <button onClick={handleLogout}>🚪 Logout</button>
//           </nav>
//         </aside>

//         {/* Main Content */}
//         <main className="content">
//           <h2>Dashboard Overview</h2>

//         {/* I added this now*/}
//         {/* ================= Traffic Monitoring ================= */}

// <div className="traffic-card">

// <div className="traffic-header">
//   <span className="traffic-icon">📍</span>
//   <h3>AI Traffic Monitoring</h3>
//   <p className="traffic-subtitle">
//       Real-time GPS Location Tracking
//     </p>
// </div>

// <div className="traffic-grid">

//   <div className="traffic-item">
//     <span className="label">🛰 GPS Status</span>
//     <span className={`status-badge ${gpsEnabled ? "online" : "offline"}`}>
//         {gpsStatus}
//     </span>
//   </div>

//   <div className="traffic-item">
//   <span className="label">🟢 Monitoring</span>
//   <span className={`status-badge ${gpsEnabled ? "online" : "offline"}`}>
//     {gpsEnabled ? "Active" : "Inactive"}
//   </span>
// </div>

// <div className="traffic-item">
//   <span className="label">📍 Latitude</span>
//   <span className="value location-value">
//     {latitude ? latitude.toFixed(6) : "--"}
//   </span>
// </div>

// <div className="traffic-item">
//   <span className="label">📍 Longitude</span>
//   <span className="value location-value">
//     {longitude ? longitude.toFixed(6) : "--"}
//   </span>
// </div>

// <div className="traffic-item">
//   <span className="label">🎯 Accuracy</span>
//   <span className={`status-badge ${accuracy && accuracy <= 20 ? "green" : "yellow"}`}>
//     {accuracy ? `${accuracy.toFixed(1)} m` : "--"}
//   </span>
// </div>

// <div className="traffic-item">
//   <span className="label">🕒 Last Updated</span>
//   <span className="value time-value">
//     {lastUpdated || "--"}
//   </span>
// </div>

// <div className="traffic-item">
//     <span className="label">📍 Current Area</span>

//     <span className="value area-value">
//     {currentArea}
// </span>
// </div>

// <div className="traffic-result">

//   <h3>🚦 Traffic Detection</h3>

//   <p>
//     <strong>Traffic Status:</strong>{" "}
//     {trafficDetected ? "🚨 Congestion Detected" : "✅ Normal"}
//   </p>

//   <p>
//     <strong>Active Users:</strong> {activeUsers}
//   </p>

//   <p>
//     <strong>Traffic Clusters:</strong> {clusterCount}
//   </p>

// </div>

// <button
//   className="action-btn"
//   onClick={startSimulation}
// >
//   🚦 Start Traffic Simulation
// </button>

// </div>



// </div>
//           {/* Stats */}
//           <div className="stats-grid">
//   <div className="stat-card">
//     <span className="icon">📊</span>
//     <span className="count">{complaints.length}</span>
//     <span className="label">Total Complaints</span>
//   </div>
//   <div className="stat-card">
//     <span className="icon">⏳</span>
//     <span className="count">{complaints.filter(c => c.status === "Pending").length}</span>
//     <span className="label">Pending</span>
//   </div>
//   <div className="stat-card">
//     <span className="icon">✅</span>
//     <span className="count">{complaints.filter(c => c.status === "Resolved").length}</span>
//     <span className="label">Resolved</span>
//   </div>
// </div>
// <div className="info-section">
//   {/* Announcement Card */}
//   <div className="info-card">
//     <div className="info-header"><span>📣</span> Announcements</div>
//     <div className="info-content">
//       <p>City water supply will be disrupted tomorrow.</p>
//     </div>
//   </div>

// {/* Feedback Card */}
// <div className="info-card">
//   <div className="info-header">
//     <span>💬</span> Feedback & Support
//   </div>
//   <div className="info-content">
//   <div className="feedback-buttons">
//     <button className="card-btn">Submit Feedback</button>
//     <button className="card-btn">Live Chat</button>
//   </div>
// </div>
// </div>

//   <div className="info-card">
//   <div className="info-header">
//     <span>📊</span> City Data Snapshot
//   </div>
//   <div className="info-content">
//     <div className="city-snapshot-row">
//   <div className="city-text">
//     <p>Air Quality: 1886</p>
//     <p>Traffic Flow: 2691</p>
//   </div>
//   <div className="bar-chart-placeholder">
//     <img
//       src={require("../assets/city-data-chart.png")}
//       alt="City Data Chart"
//       className="chart-img"
//     />
//   </div>
//     </div>
//   </div>
// </div>
// </div>

// <div className="complaints-metrics-row">
//   {/* Recent Complaints Card */}
//   <div className="info-card complaints-section">
//     <div className="info-header">
//       <span>📋</span> Recent Complaints
//     </div>
//     <div className="info-content">
//       <ul className="complaints-list">
//         <li>🕳️ Pothole on Main St. – <span className="pending">Pending</span></li>
//         <li>💡 Streetlight Outage – <span className="resolved">Resolved</span></li>
//         <li>🎶 Park Noise Complaint – <span className="pending">Pending</span></li>
//         <li>🗑️ Trash Overflow – <span className="resolved">Resolved</span></li>
//       </ul>
//     </div>
//   </div>

//   {/* Performance Metrics Card */}
//   <div className="info-card metrics-section">
//     <div className="info-header">
//       <span>📈</span> Performance Metrics
//     </div>
//     <div className="info-content">
//       <div className="metrics-grid">
//         <div className="metric-card">⏱️ Avg Resolution Time: 1.8 days</div>
//         <div className="metric-card">⭐ Satisfaction Rate: 4.5 / 5</div>
//         <div className="bar-chart-placeholder">
         
//         </div>
//       </div>
//     </div>
//   </div>
// </div>

//          {/* Action Buttons */}
// <div className="actions">
//   <button className="action-btn">📝 File a Complaint</button>
//   <button className="action-btn">📋 Track My Complaints</button>
//   <button className="action-btn">📞 Contact Support</button>
// </div>

//         </main>
//       </div>

//       {/* Footer */}
//       <footer className="footer">
//         <p>© 2028 AI CityServe | Privacy | Terms</p>
//       </footer>

//       {/* Floating Chat */}
//       <button className="floating-chat-btn" onClick={() => setShowChat(true)}>💬 Help</button>
//       {showChat && <ChatBot onClose={() => setShowChat(false)} />}
//     </div>
//   );
// }

// export default Dashboard;


import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ChatBot from "./ChatBot/ChatBot";
import "./Dashboard.css";
import TrafficSimulation from "./TrafficSimulation";

function Dashboard() {
  const navigate = useNavigate();

  const API_URL =
  process.env.NODE_ENV === "development"
    ? "http://127.0.0.1:8000"
    : "/api";

  const [showChat, setShowChat] = useState(false);

  // =========================
  // GPS DATA
  // =========================

  const [gpsStatus, setGpsStatus] = useState("Connecting...");
  const [gpsEnabled, setGpsEnabled] = useState(false);

  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [accuracy, setAccuracy] = useState(null);

  const [lastUpdated, setLastUpdated] = useState("");
  const [currentArea, setCurrentArea] = useState("Fetching location...");
  const [locationError, setLocationError] = useState("");

  // =========================
  // TRAFFIC DATA
  // =========================

  const [trafficDetected, setTrafficDetected] = useState(false);
  const [activeUsers, setActiveUsers] = useState(0);
  const [clusterCount, setClusterCount] = useState(0);

  const [showSimulation, setShowSimulation] = useState(false);

  // =========================
  // SIMULATION
  // =========================

  const [simulationRunning, setSimulationRunning] = useState(false);
  const [simulationMessage, setSimulationMessage] = useState(
    "Simulation not started"
  );

  const addressFetched = useRef(false);
  const pollingRef = useRef(null);

  const token = localStorage.getItem("token");
  const role = (localStorage.getItem("role") || "").toLowerCase();

  // =========================
  // AUTHENTICATION
  // =========================

  useEffect(() => {
    if (!token || role !== "user") {
      navigate("/", { replace: true });
    }
  }, [token, role, navigate]);

  // =========================
  // GPS TRACKING
  // =========================

  useEffect(() => {
    if (!navigator.geolocation) {
      setGpsStatus("Not Supported");
      setLocationError(
        "Geolocation is not supported by your browser."
      );
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const acc = position.coords.accuracy;

        setLatitude(lat);
        setLongitude(lon);
        setAccuracy(acc);

        setGpsEnabled(true);
        setGpsStatus("Connected");

        setLastUpdated(
          new Date().toLocaleTimeString()
        );

        setLocationError("");

        // Fetch readable location only once
        if (!addressFetched.current) {
          addressFetched.current = true;
          fetchAddress(lat, lon);
        }

        // Send real GPS location to backend
        sendLocationToBackend(lat, lon, acc);
      },

      (error) => {
        setGpsEnabled(false);
        setGpsStatus("Permission Denied");
        setLocationError(error.message);
      },

      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  // =========================
  // REVERSE GEOCODING
  // =========================

  const fetchAddress = async (lat, lon) => {
    try {
      const res = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&accept-language=en`
      );

      const address = res.data.address;

      const area =
        address.suburb ||
        address.neighbourhood ||
        address.village ||
        address.town ||
        address.city ||
        "Unknown Area";

      const city =
        address.city ||
        address.town ||
        "";

      const state =
        address.state ||
        "";

      setCurrentArea(
        `${area}, ${city}, ${state}`
      );
    } catch (err) {
      console.error(
        "Reverse geocoding failed:",
        err
      );

      setCurrentArea(
        "Unable to fetch location"
      );
    }
  };

  // =========================
  // SEND GPS TO BACKEND
  // =========================

  const sendLocationToBackend = async (
    lat,
    lon,
    acc
  ) => {
    try {
      await axios.post(
        `${API_URL}/traffic/update-location`,
        {
          latitude: lat,
          longitude: lon,
          accuracy: acc,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (err) {
      console.error(
        "Failed to send location:",
        err
      );
    }
  };

  // =========================
  // FETCH TRAFFIC
  // =========================

  const fetchTraffic = async () => {
    try {
      const res = await axios.get(
        `${API_URL}/traffic/detect`
      );

      setTrafficDetected(
        res.data.traffic_detected
      );

      setActiveUsers(
        res.data.active_users
      );

      setClusterCount(
        res.data.clusters?.length || 0
      );

    } catch (err) {
      console.error(
        "Traffic detection failed:",
        err
      );
    }
  };

  // =========================
  // START SIMULATION
  // =========================
  const startSimulation = async () => {

    try {

        setSimulationRunning(true);

        setSimulationMessage(
            "Creating virtual users..."
        );

        /*
         * Start the REAL backend simulation.
         *
         * This is what allows the police dashboard
         * and AI detection system to receive the
         * simulated traffic data.
         */

        await axios.get(
            `${API_URL}/traffic/simulate`
        );


        setSimulationMessage(
            "Virtual users created. AI is detecting traffic..."
        );


        /*
         * Open the visual demonstration popup.
         *
         * The popup has its own map.
         */

        setShowSimulation(true);


        /*
         * Update the dashboard statistics.
         */

        await fetchTraffic();


        /*
         * Continue monitoring the backend.
         */

        pollingRef.current =
            setInterval(() => {

                fetchTraffic();

            }, 2000);


    } catch (err) {

        console.error(
            "Simulation failed:",
            err
        );


        setSimulationRunning(false);

        setSimulationMessage(
            "Simulation failed. Please try again."
        );

    }

};

const handleSimulationComplete = () => {

  setShowSimulation(false);

  setSimulationRunning(false);

  setSimulationMessage(
      "Simulation completed successfully"
  );


  if (pollingRef.current) {

      clearInterval(
          pollingRef.current
      );

      pollingRef.current = null;

  }


  fetchTraffic();

};
  // =========================
  // STOP SIMULATION
  // =========================

  const stopSimulation = () => {
    if (pollingRef.current) {
      clearInterval(pollingRef.current);
      pollingRef.current = null;
    }

    setSimulationRunning(false);

    setSimulationMessage(
      "Simulation stopped"
    );
  };

  // Cleanup polling
  useEffect(() => {
    return () => {
      if (pollingRef.current) {
        clearInterval(pollingRef.current);
      }
    };
  }, []);

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {
    localStorage.clear();
    navigate("/", {
      replace: true,
    });
  };

  // =========================
  // UI
  // =========================

  return (
    <div className="cityserve-user-dashboard">

      {/* ================= HEADER ================= */}

      <header className="user-topbar">

        <div className="user-logo">
          🚦 AI CityServe
        </div>

        <div className="user-topbar-right">
          <span className="user-role">
            Citizen
          </span>

          <button
            onClick={handleLogout}
            className="user-logout-btn"
          >
            Logout
          </button>
        </div>

      </header>


      {/* ================= BODY ================= */}

      <div className="user-dashboard-body">

        {/* ================= SIDEBAR ================= */}

        <aside className="user-sidebar">

          <div className="sidebar-title">
            <h2>Menu</h2>
          </div>

          <nav className="user-sidebar-nav">

            <button
              className="active"
              onClick={() =>
                navigate("/dashboard")
              }
            >
              🏠 Dashboard
            </button>

            <button
              onClick={() =>
                navigate("/profile")
              }
            >
              👤 Profile
            </button>

            <button
              onClick={() =>
                navigate("/settings")
              }
            >
              ⚙️ Settings
            </button>

            <button
              onClick={() =>
                navigate("/help")
              }
            >
              ❓ Help
            </button>

            <button
              onClick={handleLogout}
            >
              🚪 Logout
            </button>

          </nav>

        </aside>


        {/* ================= MAIN ================= */}

        <main className="user-main-content">

          <div className="welcome-section">

            <h1>
              Traffic Monitoring Dashboard
            </h1>

            <p>
              Your device contributes GPS mobility
              data to AI-based real-time traffic
              monitoring.
            </p>

          </div>


          {/* ================= GPS STATUS ================= */}

          <section className="user-section">

            <div className="section-heading">
              <div>
                <h2>📍 Your Location</h2>

                <p>
                  Real-time GPS monitoring
                </p>
              </div>

              <span
                className={
                  gpsEnabled
                    ? "connection-badge connected"
                    : "connection-badge disconnected"
                }
              >
                {gpsEnabled
                  ? "● GPS Connected"
                  : "● GPS Offline"}
              </span>

            </div>


            <div className="location-grid">

              <div className="location-box">
                <span>📍 Latitude</span>

                <strong>
                  {latitude !== null
                    ? latitude.toFixed(6)
                    : "--"}
                </strong>
              </div>


              <div className="location-box">
                <span>📍 Longitude</span>

                <strong>
                  {longitude !== null
                    ? longitude.toFixed(6)
                    : "--"}
                </strong>
              </div>


              <div className="location-box">
                <span>🎯 GPS Accuracy</span>

                <strong>
                  {accuracy !== null
                    ? `${accuracy.toFixed(1)} m`
                    : "--"}
                </strong>
              </div>


              <div className="location-box">
                <span>🕒 Last Updated</span>

                <strong>
                  {lastUpdated || "--"}
                </strong>
              </div>

            </div>


            <div className="current-area-box">

              <span>
                📌 Current Area
              </span>

              <strong>
                {currentArea}
              </strong>

            </div>

            {locationError && (
              <p className="location-error">
                ⚠️ {locationError}
              </p>
            )}

          </section>


          {/* ================= TRAFFIC MONITORING ================= */}

          <section className="user-section traffic-monitor-section">

            <div className="section-heading">

              <div>
                <h2>
                  🚦 AI Traffic Monitoring
                </h2>

                <p>
                  AI analyzes nearby GPS users
                  to identify possible congestion.
                </p>
              </div>

              <span
                className={
                  trafficDetected
                    ? "traffic-badge detected"
                    : "traffic-badge normal"
                }
              >
                {trafficDetected
                  ? "🚨 Congestion Detected"
                  : "✅ Normal"}
              </span>

            </div>


            {/* TRAFFIC CARDS */}

            <div className="traffic-stats-grid">

              <div className="traffic-stat-card">

                <span className="traffic-stat-icon">
                  👥
                </span>

                <strong>
                  {activeUsers}
                </strong>

                <span>
                  Active Users
                </span>

              </div>


              <div className="traffic-stat-card">

                <span className="traffic-stat-icon">
                  📍
                </span>

                <strong>
                  {clusterCount}
                </strong>

                <span>
                  Traffic Clusters
                </span>

              </div>


              <div
                className={
                  trafficDetected
                    ? "traffic-stat-card danger"
                    : "traffic-stat-card safe"
                }
              >

                <span className="traffic-stat-icon">
                  🚦
                </span>

                <strong>
                  {trafficDetected
                    ? "HIGH"
                    : "NORMAL"}
                </strong>

                <span>
                  Traffic Status
                </span>

              </div>

            </div>


            {/* ================= SIMULATION ================= */}

            <div className="simulation-box">

              <div className="simulation-info">

                <h3>
                  🧪 Traffic Simulation
                </h3>

                <p>
                  Create virtual users around the
                  selected area to demonstrate how
                  AI detects traffic congestion.
                </p>

                <span className="simulation-status">
                  {simulationMessage}
                </span>

              </div>


              <div className="simulation-actions">

                {!simulationRunning ? (

                  <button
                    className="simulation-start-btn"
                    onClick={startSimulation}
                  >
                    🚦 Start Traffic Simulation
                  </button>

                ) : (

                  <button
                    className="simulation-stop-btn"
                    onClick={stopSimulation}
                  >
                    ⏹ Stop Simulation
                  </button>

                )}

              </div>

            </div>

          </section>


          {/* ================= HOW IT WORKS ================= */}

          <section className="user-section">

            <div className="section-heading">

              <div>
                <h2>
                  🔄 How AI CityServe Works
                </h2>

                <p>
                  Your role in the traffic monitoring
                  system
                </p>
              </div>

            </div>


            <div className="workflow-grid">

              <div className="workflow-step">

                <span>📍</span>

                <strong>
                  1. GPS Location
                </strong>

                <p>
                  Your device sends its GPS
                  location to the system.
                </p>

              </div>


              <div className="workflow-step">

                <span>👥</span>

                <strong>
                  2. Nearby Users
                </strong>

                <p>
                  The system combines locations
                  from multiple users.
                </p>

              </div>


              <div className="workflow-step">

                <span>🤖</span>

                <strong>
                  3. AI Detection
                </strong>

                <p>
                  AI analyzes user locations
                  to identify congestion.
                </p>

              </div>


              <div className="workflow-step">

                <span>👮</span>

                <strong>
                  4. Police Alert
                </strong>

                <p>
                  Detected congestion is
                  forwarded to the police dashboard.
                </p>

              </div>

            </div>

          </section>


          {/* ================= PRIVACY ================= */}

          <section className="privacy-box">

            <div>
              <h3>
                🔐 Your Location Privacy
              </h3>

              <p>
                Location data is used only for
                real-time traffic monitoring and
                congestion detection.
              </p>
            </div>

          </section>

        </main>

      </div>


      {/* ================= FOOTER ================= */}

      <footer className="user-footer">
        © 2028 AI CityServe | AI-Based Real-Time
        Traffic Monitoring
      </footer>


      {/* ================= CHAT ================= */}

      <button
        className="floating-chat-btn"
        onClick={() => setShowChat(true)}
      >
        💬 Help
      </button>

      {showChat && (
        <ChatBot
          onClose={() =>
            setShowChat(false)
          }
        />
      )}
{showSimulation && (

<TrafficSimulation

    latitude={latitude}

    longitude={longitude}

    onComplete={
        handleSimulationComplete
    }

/>

)}
    </div>
  );
}

export default Dashboard;