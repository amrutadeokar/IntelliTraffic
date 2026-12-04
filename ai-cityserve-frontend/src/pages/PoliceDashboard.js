

// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// import {
//     MapContainer,
//     TileLayer,
//     Marker,
//     Popup,
//     Polyline,
//     Circle
// } from "react-leaflet";

// import "leaflet/dist/leaflet.css";
// import L from "leaflet";

// import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
// import markerIcon from "leaflet/dist/images/marker-icon.png";
// import markerShadow from "leaflet/dist/images/marker-shadow.png";

// import policeCar from "../assets/police-car.png";
// import "./PoliceDashboard.css";


// /* =========================================================
//    LEAFLET ICONS
//    ========================================================= */

// const userIcon = new L.Icon({
//     iconUrl:
//         "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
//     shadowUrl: markerShadow,
//     iconSize: [25, 41],
//     iconAnchor: [12, 41],
// });

// const policeIcon = new L.Icon({
//     iconUrl:
//         "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
//     shadowUrl: markerShadow,
//     iconSize: [25, 41],
//     iconAnchor: [12, 41],
// });

// const congestionIcon = new L.Icon({
//     iconUrl:
//         "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
//     shadowUrl: markerShadow,
//     iconSize: [25, 41],
//     iconAnchor: [12, 41],
// });

// const vehicleIcon = new L.Icon({
//     iconUrl: policeCar,
//     iconSize: [40, 40],
//     iconAnchor: [20, 20],
// });



// /* =========================================================
//    FIX DEFAULT LEAFLET ICONS
//    ========================================================= */

// delete L.Icon.Default.prototype._getIconUrl;

// L.Icon.Default.mergeOptions({
//     iconRetinaUrl: markerIcon2x,
//     iconUrl: markerIcon,
//     shadowUrl: markerShadow,
// });



// /* =========================================================
//    COMPONENT
//    ========================================================= */

// function PoliceDashboard() {

//     const navigate = useNavigate();

//     const [traffic, setTraffic] = useState(null);

//     const [alertMessage, setAlertMessage] = useState(
//         "Monitoring traffic conditions..."
//     );

//     const [vehiclePosition, setVehiclePosition] = useState(null);

//     /*
//        REAL-TIME RESPONSE STAGE

//        monitoring
//        detected
//        analyzing
//        severity
//        station
//        assigned
//        dispatch
//        enroute
//        arrived
//     */

//     const [responseStage, setResponseStage] = useState("monitoring");


//     /* =====================================================
//        FETCH TRAFFIC DATA
//        ===================================================== */

//     const fetchTraffic = async () => {

//         try {

//             const trafficRes = await axios.get(
//                 "http://127.0.0.1:8000/traffic/detect"
//             );

//             const usersRes = await axios.get(
//                 "http://127.0.0.1:8000/traffic/active-users"
//             );

//             setTraffic({
//                 ...trafficRes.data,
//                 users: usersRes.data
//             });

//         } catch (err) {

//             console.error("Traffic fetch error:", err);

//         }

//     };


//     /* =====================================================
//        INITIAL FETCH + REAL-TIME POLLING
//        ===================================================== */

//     useEffect(() => {

//         fetchTraffic();

//         /*
//            Check traffic every 5 seconds.
//            This makes the dashboard behave like
//            a real-time monitoring system.
//         */

//         const polling = setInterval(() => {

//             fetchTraffic();

//         }, 5000);

//         return () => clearInterval(polling);

//     }, []);


//     /* =====================================================
//        REAL-TIME RESPONSE LIFECYCLE
//        ===================================================== */

//     useEffect(() => {

//         if (!traffic) {
//             return;
//         }

//         /*
//            Only start the response lifecycle when
//            actual congestion is detected.
//         */

//         if (
//             traffic.traffic_detected &&
//             traffic.clusters &&
//             traffic.clusters.length > 0 &&
//             responseStage === "monitoring"
//         ) {

//             setResponseStage("detected");

//             setAlertMessage(
//                 "Heavy traffic detected. AI analysis initiated."
//             );

//         }

//     }, [traffic, responseStage]);


//     /* =====================================================
//        RESPONSE STAGE TIMER
//        ===================================================== */

//     useEffect(() => {

//         if (responseStage === "monitoring") {
//             return;
//         }


//         /* -------------------------------------------------
//            CONGESTION DETECTED
//            ------------------------------------------------- */

//         if (responseStage === "detected") {

//             setAlertMessage(
//                 "Congestion detected. AI is analyzing traffic conditions..."
//             );

//             const timer = setTimeout(() => {

//                 setResponseStage("analyzing");

//             }, 5000);

//             return () => clearTimeout(timer);

//         }


//         /* -------------------------------------------------
//            AI ANALYSIS
//            ------------------------------------------------- */

//         if (responseStage === "analyzing") {

//             setAlertMessage(
//                 "AI analysis completed. Classifying congestion severity..."
//             );

//             const timer = setTimeout(() => {

//                 setResponseStage("severity");

//             }, 5000);

//             return () => clearTimeout(timer);

//         }


//         /* -------------------------------------------------
//            SEVERITY CLASSIFIED
//            ------------------------------------------------- */

//         if (responseStage === "severity") {

//             setAlertMessage(
//                 "Severity classified. Searching for nearest police station..."
//             );

//             const timer = setTimeout(() => {

//                 setResponseStage("station");

//             }, 5000);

//             return () => clearTimeout(timer);

//         }


//         /* -------------------------------------------------
//            POLICE STATION FOUND
//            ------------------------------------------------- */

//         if (responseStage === "station") {

//             setAlertMessage(
//                 "Nearest police station identified. Assigning response unit..."
//             );

//             const timer = setTimeout(() => {

//                 setResponseStage("assigned");

//             }, 5000);

//             return () => clearTimeout(timer);

//         }


//         /* -------------------------------------------------
//            UNIT ASSIGNED
//            ------------------------------------------------- */

//         if (responseStage === "assigned") {

//             setAlertMessage(
//                 "Response unit assigned. Preparing dispatch..."
//             );

//             const timer = setTimeout(() => {

//                 setResponseStage("dispatch");

//             }, 5000);

//             return () => clearTimeout(timer);

//         }


//         /* -------------------------------------------------
//            DISPATCH INITIATED
//            ------------------------------------------------- */

//         if (responseStage === "dispatch") {

//             setAlertMessage(
//                 "Dispatch initiated. Police vehicle preparing to depart..."
//             );

//             const timer = setTimeout(() => {

//                 setResponseStage("enroute");

//             }, 5000);

//             return () => clearTimeout(timer);

//         }


//         /* -------------------------------------------------
//            VEHICLE EN ROUTE
//            ------------------------------------------------- */

//         if (responseStage === "enroute") {

//             setAlertMessage(
//                 "Police unit en route to congestion location."
//             );

//         }


//         /* -------------------------------------------------
//            ARRIVED
//            ------------------------------------------------- */

//         if (responseStage === "arrived") {

//             setAlertMessage(
//                 "Police unit arrived at congestion location."
//             );

//         }

//     }, [responseStage]);


//     /* =====================================================
//        POLICE VEHICLE ANIMATION
//        ===================================================== */

//        useEffect(() => {

//         /*
//            Vehicle animation starts ONLY when
//            responseStage becomes "enroute".
    
//            IMPORTANT:
//            Do NOT put `traffic` in the dependency array.
//            Otherwise every 5-second polling update
//            restarts the animation.
//         */
    
//         if (
//             responseStage !== "enroute" ||
//             !traffic ||
//             !traffic.route ||
//             traffic.route.length === 0
//         ) {
//             return;
//         }
    
//         const route = traffic.route;
    
//         let index = 0;
    
//         // Start at police station
//         setVehiclePosition(route[0]);
    
//         const animation = setInterval(() => {
    
//             index++;
    
//             // Reached destination
//             if (index >= route.length) {
    
//                 clearInterval(animation);
    
//                 // VERY IMPORTANT:
//                 // Keep vehicle exactly at final destination
//                 setVehiclePosition(
//                     route[route.length - 1]
//                 );
    
//                 // Update lifecycle
//                 setResponseStage("arrived");
    
//                 return;
//             }
    
//             // Move vehicle
//             setVehiclePosition(route[index]);
    
//         }, 300);
    
//         return () => {
//             clearInterval(animation);
//         };
    
//     }, [responseStage]);

//     /* =====================================================
//        WAITING STATE
//        ===================================================== */

//     if (
//         !traffic ||
//         !traffic.users ||
//         traffic.users.length === 0
//     ) {

//         return (

//             <div className="police-dashboard-page">

//                 {/* HEADER */}

//                 <header className="nav-bar">

//                     <div className="logo">
//                         🏙 Smart City Complaint Portal
//                     </div>

//                     <button
//                         className="home-btn"
//                         onClick={() => navigate("/")}
//                     >
//                         Home
//                     </button>

//                 </header>


//                 <div className="police-dashboard-container">

//                     <h1>
//                         🚓 AI CityServe Police Dashboard
//                     </h1>

//                     <hr />

//                     <h2>
//                         📡 Waiting for GPS users...
//                     </h2>

//                 </div>


//                 {/* FOOTER */}

//                 <footer className="footer">
//                     © 2026 Smart City Portal | All Rights Reserved
//                 </footer>

//             </div>

//         );

//     }


//     /* =====================================================
//        SEVERITY
//        ===================================================== */

//     let severity = "LOW";

//     let severityClass = "police-severity-low";


//     if (traffic.congestion_score >= 80) {

//         severity = "SEVERE";

//         severityClass = "police-severity-severe";

//     }

//     else if (traffic.congestion_score >= 60) {

//         severity = "HIGH";

//         severityClass = "police-severity-high";

//     }

//     else if (traffic.congestion_score >= 30) {

//         severity = "MODERATE";

//         severityClass = "police-severity-moderate";

//     }


//     /* =====================================================
//        POLICE STATION POSITION
//        ===================================================== */

//     const policeStationPosition =
//         traffic.route &&
//         traffic.route.length > 0
//             ? traffic.route[0]
//             : null;


//     /* =====================================================
//        CURRENT STAGE TEXT
//        ===================================================== */

//     const stageText = {

//         monitoring:
//             "📡 MONITORING TRAFFIC",

//         detected:
//             "🚨 CONGESTION DETECTED",

//         analyzing:
//             "🤖 AI ANALYSIS",

//         severity:
//             "⚠️ SEVERITY CLASSIFIED",

//         station:
//             "📍 POLICE STATION FOUND",

//         assigned:
//             "👮 UNIT ASSIGNED",

//         dispatch:
//             "📡 DISPATCH INITIATED",

//         enroute:
//             "🚔 VEHICLE EN ROUTE",

//         arrived:
//             "✅ ARRIVED AT LOCATION"

//     };


//     /* =====================================================
//        STAGE NUMBER
//        ===================================================== */

//     const stageNumber = {

//         monitoring: 0,

//         detected: 1,

//         analyzing: 2,

//         severity: 3,

//         station: 4,

//         assigned: 5,

//         dispatch: 6,

//         enroute: 7,

//         arrived: 8

//     };


//     /* =====================================================
//        RETURN
//        ===================================================== */

//     return (

//         <div className="police-dashboard-page">


//             {/* =================================================
//                 STANDARD HEADER
//                ================================================= */}

//             <header className="nav-bar">

//                 <div className="logo">
//                     🏙 Smart City Complaint Portal
//                 </div>

//                 <button
//                     className="home-btn"
//                     onClick={() => navigate("/")}
//                 >
//                     Home
//                 </button>

//             </header>


//             <div className="police-dashboard-container">


//                 {/* =================================================
//                     DASHBOARD TITLE
//                    ================================================= */}

//                 <h1>
//                     🚓 AI CityServe Police Dashboard
//                 </h1>

//                 <hr />


//                 {/* =================================================
//                     REAL-TIME RESPONSE LIFECYCLE
//                    ================================================= */}

//                 <div className="response-lifecycle">

//                     <div className="lifecycle-header">

//                         <div>

//                             <h2>
//                                 🚨 AI Traffic Response
//                             </h2>

//                             <p>
//                                 Real-time incident detection and emergency response
//                             </p>

//                         </div>

//                         <div className="lifecycle-stage">

//                             {stageText[responseStage]}

//                         </div>

//                     </div>


//                     <div className="lifecycle-progress">

//                         <div
//                             className="lifecycle-progress-fill"
//                             style={{
//                                 width:
//                                     `${(stageNumber[responseStage] / 8) * 100}%`
//                             }}
//                         />

//                     </div>


//                     <div className="lifecycle-steps">


//                         <div
//                             className={
//                                 stageNumber[responseStage] >= 1
//                                     ? "lifecycle-step completed"
//                                     : "lifecycle-step"
//                             }
//                         >
//                             <span>🚨</span>
//                             <small>Detected</small>
//                         </div>


//                         <div
//                             className={
//                                 stageNumber[responseStage] >= 2
//                                     ? "lifecycle-step completed"
//                                     : "lifecycle-step"
//                             }
//                         >
//                             <span>🤖</span>
//                             <small>AI Analysis</small>
//                         </div>


//                         <div
//                             className={
//                                 stageNumber[responseStage] >= 3
//                                     ? "lifecycle-step completed"
//                                     : "lifecycle-step"
//                             }
//                         >
//                             <span>⚠️</span>
//                             <small>Severity</small>
//                         </div>


//                         <div
//                             className={
//                                 stageNumber[responseStage] >= 4
//                                     ? "lifecycle-step completed"
//                                     : "lifecycle-step"
//                             }
//                         >
//                             <span>📍</span>
//                             <small>Station</small>
//                         </div>


//                         <div
//                             className={
//                                 stageNumber[responseStage] >= 5
//                                     ? "lifecycle-step completed"
//                                     : "lifecycle-step"
//                             }
//                         >
//                             <span>👮</span>
//                             <small>Unit Assigned</small>
//                         </div>


//                         <div
//                             className={
//                                 stageNumber[responseStage] >= 6
//                                     ? "lifecycle-step completed"
//                                     : "lifecycle-step"
//                             }
//                         >
//                             <span>📡</span>
//                             <small>Dispatch</small>
//                         </div>


//                         <div
//                             className={
//                                 stageNumber[responseStage] >= 7
//                                     ? "lifecycle-step completed"
//                                     : "lifecycle-step"
//                             }
//                         >
//                             <span>🚔</span>
//                             <small>En Route</small>
//                         </div>


//                         <div
//                             className={
//                                 stageNumber[responseStage] >= 8
//                                     ? "lifecycle-step completed"
//                                     : "lifecycle-step"
//                             }
//                         >
//                             <span>✅</span>
//                             <small>Arrived</small>
//                         </div>

//                     </div>

//                 </div>


//                 {/* =================================================
//                     TOP CARDS
//                    ================================================= */}

//                 <div className="police-cards-row">


//                     <div className="police-card">

//                         <h3>
//                             👥 Active Users
//                         </h3>

//                         <h1>
//                             {traffic.active_users}
//                         </h1>

//                     </div>


//                     <div className="police-card">

//                         <h3>
//                             🚦 Traffic Status
//                         </h3>

//                         <h2>

//                             {
//                                 responseStage === "monitoring"

//                                     ? "📡 Monitoring"

//                                     : traffic.traffic_detected

//                                         ? "🚨 Congestion"

//                                         : "✅ Normal"
//                             }

//                         </h2>

//                     </div>


//                     <div className="police-card">

//                         <h3>
//                             📍 Clusters
//                         </h3>

//                         <h1>
//                             {traffic.clusters.length}
//                         </h1>

//                     </div>


//                 </div>


//                 {/* =================================================
//                     TRAFFIC ALERT
//                    ================================================= */}

//                 <div className="police-alert-box">

//                     <h2>
//                         🚨 Traffic Response Status
//                     </h2>

//                     <p>
//                         {alertMessage}
//                     </p>

//                 </div>


//                 {/* =================================================
//                     MAP + AI PANEL
//                    ================================================= */}

//                 <div className="police-main-content">


//                     {/* =================================================
//                         MAP
//                        ================================================= */}

//                     <div className="police-map-section">

//                         <h2>
//                             🗺 Live Traffic Map
//                         </h2>


//                         <MapContainer

//                             center={[
//                                 Number(traffic.users[0].latitude),
//                                 Number(traffic.users[0].longitude)
//                             ]}

//                             zoom={15}

//                             className="police-leaflet-map"

//                         >


//                             <TileLayer
//                                 attribution="&copy; OpenStreetMap contributors"
//                                 url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                             />


//                             {/* USER MARKERS */}

//                             {traffic.users.map((user, index) => (

//                                 <Marker

//                                     key={index}

//                                     icon={userIcon}

//                                     position={[
//                                         Number(user.latitude),
//                                         Number(user.longitude)
//                                     ]}

//                                 >

//                                     <Popup>
//                                         👤 {user.email}
//                                     </Popup>

//                                 </Marker>

//                             ))}


//                             {/* POLICE ROUTE */}

//                             {traffic.route &&
//                                 traffic.route.length > 0 &&
//                                 stageNumber[responseStage] >= 5 && (

//                                     <Polyline
//                                         positions={traffic.route}
//                                         pathOptions={{
//                                             color: "blue",
//                                             weight: 6
//                                         }}
//                                     />

//                                 )
//                             }


//                             {/* MOVING POLICE VEHICLE */}

//                             {vehiclePosition &&
//                                 responseStage === "enroute" && (

//                                     <Marker

//                                         position={vehiclePosition}

//                                         icon={vehicleIcon}

//                                     >

//                                         <Popup>
//                                             🚔 Police Vehicle — En Route
//                                         </Popup>

//                                     </Marker>

//                                 )
//                             }


//                             {/* ARRIVED VEHICLE */}

//                             {vehiclePosition &&
//                                 responseStage === "arrived" && (

//                                     <Marker

//                                         position={vehiclePosition}

//                                         icon={vehicleIcon}

//                                     >

//                                         <Popup>
//                                             ✅ Police Vehicle Arrived
//                                         </Popup>

//                                     </Marker>

//                                 )
//                             }


//                             {/* POLICE STATION */}

//                             {traffic.police_station !== "--" &&
//                                 policeStationPosition &&
//                                 stageNumber[responseStage] >= 4 && (

//                                     <Marker

//                                         icon={policeIcon}

//                                         position={policeStationPosition}

//                                     >

//                                         <Popup>

//                                             🚓 Police Station

//                                             <br />

//                                             {traffic.police_station}

//                                         </Popup>

//                                     </Marker>

//                                 )
//                             }


//                             {/* CONGESTION ZONE */}

//                             {traffic.traffic_detected &&
//                                 traffic.clusters &&
//                                 traffic.clusters.length > 0 &&
//                                 stageNumber[responseStage] >= 1 && (

//                                     <Circle

//                                         center={[
//                                             Number(
//                                                 traffic.clusters[0]
//                                                     .center_latitude
//                                             ),
//                                             Number(
//                                                 traffic.clusters[0]
//                                                     .center_longitude
//                                             )
//                                         ]}

//                                         radius={120}

//                                         pathOptions={{
//                                             color: "red",
//                                             fillColor: "red",
//                                             fillOpacity: 0.25
//                                         }}

//                                     >

//                                         <Popup>

//                                             🚨 Congestion Zone

//                                             <br />

//                                             Users:{" "}

//                                             {
//                                                 traffic.clusters[0]
//                                                     .user_count
//                                             }

//                                         </Popup>

//                                     </Circle>

//                                 )
//                             }


//                             {/* CONGESTION AREA MARKER */}

//                             {traffic.route &&
//                                 traffic.route.length > 0 &&
//                                 stageNumber[responseStage] >= 1 && (

//                                     <Marker

//                                         icon={congestionIcon}

//                                         position={
//                                             traffic.route[
//                                                 traffic.route.length - 1
//                                             ]
//                                         }

//                                     >

//                                         <Popup>

//                                             🚨 Congestion Area

//                                             <br />

//                                             {traffic.congestion_area}

//                                         </Popup>

//                                     </Marker>

//                                 )
//                             }


//                         </MapContainer>

//                     </div>


//                     {/* =================================================
//                         AI ANALYSIS PANEL
//                        ================================================= */}

//                     <div className="police-ai-panel">


//                         <h2>
//                             🤖 AI Analysis
//                         </h2>

//                         <hr />


//                         {/* CONGESTION AREA */}

//                         <p>
//                             <strong>
//                                 📍 Congestion Area
//                             </strong>
//                         </p>

//                         <p>

//                             {stageNumber[responseStage] >= 2

//                                 ? (
//                                     traffic.congestion_area ||
//                                     "Detecting..."
//                                 )

//                                 : "Waiting for AI detection..."}

//                         </p>


//                         <hr />


//                         {/* TRAFFIC STATUS */}

//                         <p>
//                             <strong>
//                                 🚦 Traffic Status
//                             </strong>
//                         </p>

//                         <p
//                             className={
//                                 traffic.traffic_detected
//                                     ? "police-status-text police-status-red"
//                                     : "police-status-text police-status-green"
//                             }
//                         >

//                             {stageNumber[responseStage] >= 1

//                                 ? traffic.traffic_detected
//                                     ? "HIGH"
//                                     : "NORMAL"

//                                 : "MONITORING"}

//                         </p>


//                         <hr />


//                         {/* CONGESTION SCORE */}

//                         <p>
//                             <strong>
//                                 📊 Congestion Score
//                             </strong>
//                         </p>

//                         <p>

//                             {stageNumber[responseStage] >= 2

//                                 ? `${traffic.congestion_score || "--"}%`

//                                 : "--"}

//                         </p>


//                         <hr />


//                         {/* SEVERITY */}

//                         <p>
//                             <strong>
//                                 ⚠️ Severity
//                             </strong>
//                         </p>

//                         <p className={severityClass}>

//                             {stageNumber[responseStage] >= 3

//                                 ? severity

//                                 : "Analyzing..."}

//                         </p>


//                         <hr />


//                         {/* NEARBY USERS */}

//                         <p>
//                             <strong>
//                                 👥 Nearby Users
//                             </strong>
//                         </p>

//                         <p>

//                             {stageNumber[responseStage] >= 2

//                                 ? traffic.active_users

//                                 : "--"}

//                         </p>


//                         <hr />


//                         {/* AVERAGE SPEED */}

//                         <p>
//                             <strong>
//                                 🚗 Average Speed
//                             </strong>
//                         </p>

//                         <p>

//                             {stageNumber[responseStage] >= 2

//                                 ? `${traffic.average_speed || "--"} km/h`

//                                 : "--"}

//                         </p>


//                         <hr />


//                         {/* POLICE STATION */}

//                         <p>
//                             <strong>
//                                 🚓 Nearest Police Station
//                             </strong>
//                         </p>

//                         <p>

//                             {stageNumber[responseStage] >= 4

//                                 ? (
//                                     <strong>
//                                         {traffic.police_station}
//                                     </strong>
//                                 )

//                                 : "Searching..."}

//                         </p>


//                         {stageNumber[responseStage] >= 4 && (

//                             <>

//                                 <p>
//                                     {traffic.police_address}
//                                 </p>

//                                 <p>

//                                     {
//                                         traffic.police_distance

//                                             ? `${(
//                                                 traffic.police_distance / 1000
//                                             ).toFixed(2)} km away`

//                                             : "--"
//                                     }

//                                 </p>

//                             </>

//                         )}


//                         <hr />


//                         {/* RESPONSE TIME */}

//                         <p>
//                             <strong>
//                                 ⏱ Estimated Response Time
//                             </strong>
//                         </p>

//                         <p>

//                             {stageNumber[responseStage] >= 4

//                                 ? `${traffic.response_time || "--"} min`

//                                 : "--"}

//                         </p>


//                         <hr />


//                         {/* POLICE DISPATCH */}

//                         <h3>
//                             🚓 Police Dispatch
//                         </h3>


//                         {/* OFFICER */}

//                         <div className="police-dispatch-box">

//                             <p>
//                                 <strong>
//                                     👮 Officer
//                                 </strong>
//                             </p>

//                             <p>

//                                 {stageNumber[responseStage] >= 5

//                                     ? traffic.assigned_officer

//                                     : "Waiting for assignment..."}

//                             </p>

//                         </div>


//                         {/* VEHICLE */}

//                         <div className="police-dispatch-box">

//                             <p>
//                                 <strong>
//                                     🚔 Vehicle
//                                 </strong>
//                             </p>

//                             <p>

//                                 {stageNumber[responseStage] >= 5

//                                     ? traffic.assigned_vehicle

//                                     : "Not assigned"}

//                             </p>

//                         </div>


//                         {/* DISPATCH STATUS */}

//                         <div
//                             className={
//                                 stageNumber[responseStage] >= 6

//                                     ? "police-dispatch-box police-dispatch-status-box"

//                                     : "police-dispatch-box"
//                             }
//                         >

//                             <p>
//                                 <strong>
//                                     📡 Status
//                                 </strong>
//                             </p>

//                             <p className="police-status-text police-status-green">

//                                 {stageNumber[responseStage] >= 6

//                                     ? traffic.dispatch_status

//                                     : "STANDBY"}

//                             </p>

//                         </div>


//                         <hr />


//                         {/* CURRENT RESPONSE */}

//                         <p>
//                             <strong>
//                                 📡 Current Response
//                             </strong>
//                         </p>

//                         <p className="police-status-text">

//                             {stageText[responseStage]}

//                         </p>


//                         <hr />


//                         {/* ALERT STATUS */}

//                         <p>
//                             <strong>
//                                 ✅ Alert Status
//                             </strong>
//                         </p>

//                         <p>

//                             {stageNumber[responseStage] >= 6

//                                 ? "ALERT SENT"

//                                 : "NO ALERT"}

//                         </p>


//                     </div>

//                 </div>

//             </div>


//             {/* =================================================
//                 STANDARD FOOTER
//                ================================================= */}

//             <footer className="footer">

//                 © 2026 Smart City Portal | All Rights Reserved

//             </footer>


//         </div>

//     );

// }

// export default PoliceDashboard;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    Polyline,
    Circle
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import L from "leaflet";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import policeCar from "../assets/police-car.png";
import "./PoliceDashboard.css";


/* =========================================================
   LEAFLET ICONS
   ========================================================= */

const userIcon = new L.Icon({
    iconUrl:
        "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

const policeIcon = new L.Icon({
    iconUrl:
        "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

const congestionIcon = new L.Icon({
    iconUrl:
        "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

const vehicleIcon = new L.Icon({
    iconUrl: policeCar,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
});



/* =========================================================
   FIX DEFAULT LEAFLET ICONS
   ========================================================= */

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});



/* =========================================================
   COMPONENT
   ========================================================= */

function PoliceDashboard() {

    const navigate = useNavigate();

    const API_URL =
        process.env.NODE_ENV === "development"
            ? "http://127.0.0.1:8000"
            : "/api";

    const [traffic, setTraffic] = useState(null);

    const [alertMessage, setAlertMessage] = useState(
        "Monitoring traffic conditions..."
    );

    const [vehiclePosition, setVehiclePosition] = useState(null);
    const [alertAcknowledged, setAlertAcknowledged] = useState(false);

    const [responseStage, setResponseStage] = useState("monitoring");

    /*
       REAL-TIME RESPONSE STAGE

       monitoring
       detected
       analyzing
       severity
       station
       assigned
       dispatch
       enroute
       arrived
    */



    /* =====================================================
       ⭐ NEW POPUP
       ===================================================== */

    const [showTrafficNotification, setShowTrafficNotification] =
        useState(true);


    /* =====================================================
       FETCH TRAFFIC DATA
       ===================================================== */

    const fetchTraffic = async () => {

        try {

            const trafficRes = await axios.get(
                `${API_URL}/traffic/detect`
            );

            const usersRes = await axios.get(
                `${API_URL}/traffic/active-users`
            );

            setTraffic({
                ...trafficRes.data,
                users: usersRes.data
            });

        } catch (err) {

            console.error("Traffic fetch error:", err);

        }

    };


    /* =====================================================
       INITIAL FETCH + REAL-TIME POLLING
       ===================================================== */

    useEffect(() => {

        fetchTraffic();

        /*
           Check traffic every 5 seconds.
           This makes the dashboard behave like
           a real-time monitoring system.
        */

        const polling = setInterval(() => {

            fetchTraffic();

        }, 5000);

        return () => clearInterval(polling);

    }, []);


    /* =====================================================
       REAL-TIME RESPONSE LIFECYCLE
       ===================================================== */

    useEffect(() => {

        if (!traffic) {
            return;
        }

        /*
           Only start the response lifecycle when
           actual congestion is detected.
        */

           if (
            alertAcknowledged &&
            traffic.traffic_detected &&
            traffic.clusters &&
            traffic.clusters.length > 0 &&
            responseStage === "monitoring"
        ) {
            setResponseStage("detected");
        
            setAlertMessage(
                "Heavy traffic detected. AI analysis initiated."
            );
        }

    }, [traffic, responseStage, alertAcknowledged]);


    /* =====================================================
       RESPONSE STAGE TIMER
       ===================================================== */

    useEffect(() => {

        if (responseStage === "monitoring") {
            return;
        }


        /* -------------------------------------------------
           CONGESTION DETECTED
           ------------------------------------------------- */

        if (responseStage === "detected") {

            setAlertMessage(
                "Congestion detected. AI is analyzing traffic conditions..."
            );

            const timer = setTimeout(() => {

                setResponseStage("analyzing");

            }, 5000);

            return () => clearTimeout(timer);

        }


        /* -------------------------------------------------
           AI ANALYSIS
           ------------------------------------------------- */

        if (responseStage === "analyzing") {

            setAlertMessage(
                "AI analysis completed. Classifying congestion severity..."
            );

            const timer = setTimeout(() => {

                setResponseStage("severity");

            }, 5000);

            return () => clearTimeout(timer);

        }


        /* -------------------------------------------------
           SEVERITY CLASSIFIED
           ------------------------------------------------- */

        if (responseStage === "severity") {

            setAlertMessage(
                "Severity classified. Searching for nearest police station..."
            );

            const timer = setTimeout(() => {

                setResponseStage("station");

            }, 5000);

            return () => clearTimeout(timer);

        }


        /* -------------------------------------------------
           POLICE STATION FOUND
           ------------------------------------------------- */

        if (responseStage === "station") {

            setAlertMessage(
                "Nearest police station identified. Assigning response unit..."
            );

            const timer = setTimeout(() => {

                setResponseStage("assigned");

            }, 5000);

            return () => clearTimeout(timer);

        }


        /* -------------------------------------------------
           UNIT ASSIGNED
           ------------------------------------------------- */

        if (responseStage === "assigned") {

            setAlertMessage(
                "Response unit assigned. Preparing dispatch..."
            );

            const timer = setTimeout(() => {

                setResponseStage("dispatch");

            }, 5000);

            return () => clearTimeout(timer);

        }


        /* -------------------------------------------------
           DISPATCH INITIATED
           ------------------------------------------------- */

        if (responseStage === "dispatch") {

            setAlertMessage(
                "Dispatch initiated. Police vehicle preparing to depart..."
            );

            const timer = setTimeout(() => {

                setResponseStage("enroute");

            }, 5000);

            return () => clearTimeout(timer);

        }


        /* -------------------------------------------------
           VEHICLE EN ROUTE
           ------------------------------------------------- */

        if (responseStage === "enroute") {

            setAlertMessage(
                "Police unit en route to congestion location."
            );

        }


        /* -------------------------------------------------
           ARRIVED
           ------------------------------------------------- */

        if (responseStage === "arrived") {

            setAlertMessage(
                "Police unit arrived at congestion location."
            );

        }

    }, [responseStage]);


    /* =====================================================
       POLICE VEHICLE ANIMATION
       ===================================================== */

    useEffect(() => {

        /*
           Vehicle animation starts ONLY when
           responseStage becomes "enroute".

           IMPORTANT:
           Do NOT put `traffic` in the dependency array.
           Otherwise every 5-second polling update
           restarts the animation.
        */

        if (
            responseStage !== "enroute" ||
            !traffic ||
            !traffic.route ||
            traffic.route.length === 0
        ) {
            return;
        }

        const route = traffic.route;

        let index = 0;

        // Start at police station
        setVehiclePosition(route[0]);

        const animation = setInterval(() => {

            index++;

            // Reached destination
            if (index >= route.length) {

                clearInterval(animation);

                // VERY IMPORTANT:
                // Keep vehicle exactly at final destination
                setVehiclePosition(
                    route[route.length - 1]
                );

                // Update lifecycle
                setResponseStage("arrived");

                return;
            }

            // Move vehicle
            setVehiclePosition(route[index]);

        }, 300);

        return () => {
            clearInterval(animation);
        };

    }, [responseStage]);


    /* =====================================================
       WAITING STATE
       ===================================================== */

    if (
        !traffic ||
        !traffic.users ||
        traffic.users.length === 0
    ) {

        return (

            <div className="police-dashboard-page">

                {/* HEADER */}

                <header className="nav-bar">

                    <div className="logo">
                        🏙 Smart City Complaint Portal
                    </div>

                    <button
                        className="home-btn"
                        onClick={() => navigate("/")}
                    >
                        Home
                    </button>

                </header>


                <div className="police-dashboard-container">

                    <h1>
                        🚓 AI CityServe Police Dashboard
                    </h1>

                    <hr />

                    <h2>
                        📡 Waiting for GPS users...
                    </h2>

                </div>


                {/* FOOTER */}

                <footer className="footer">
                    © 2026 Smart City Portal | All Rights Reserved
                </footer>

            </div>

        );

    }


    /* =====================================================
       SEVERITY
       ===================================================== */

    let severity = "LOW";

    let severityClass = "police-severity-low";


    if (traffic.congestion_score >= 80) {

        severity = "SEVERE";

        severityClass = "police-severity-severe";

    }

    else if (traffic.congestion_score >= 60) {

        severity = "HIGH";

        severityClass = "police-severity-high";

    }

    else if (traffic.congestion_score >= 30) {

        severity = "MODERATE";

        severityClass = "police-severity-moderate";

    }


    /* =====================================================
       POLICE STATION POSITION
       ===================================================== */

    const policeStationPosition =
        traffic.route &&
        traffic.route.length > 0
            ? traffic.route[0]
            : null;


    /* =====================================================
       CURRENT STAGE TEXT
       ===================================================== */

    const stageText = {

        monitoring:
            "📡 MONITORING TRAFFIC",

        detected:
            "🚨 CONGESTION DETECTED",

        analyzing:
            "🤖 AI ANALYSIS",

        severity:
            "⚠️ SEVERITY CLASSIFIED",

        station:
            "📍 POLICE STATION FOUND",

        assigned:
            "👮 UNIT ASSIGNED",

        dispatch:
            "📡 DISPATCH INITIATED",

        enroute:
            "🚔 VEHICLE EN ROUTE",

        arrived:
            "✅ ARRIVED AT LOCATION"

    };


    /* =====================================================
       STAGE NUMBER
       ===================================================== */

    const stageNumber = {

        monitoring: 0,

        detected: 1,

        analyzing: 2,

        severity: 3,

        station: 4,

        assigned: 5,

        dispatch: 6,

        enroute: 7,

        arrived: 8

    };


    /* =====================================================
       RETURN
       ===================================================== */

    return (

        <div className="police-dashboard-page">


            {/* =================================================
                ⭐ NEW TRAFFIC NOTIFICATION POPUP
               ================================================= */}

            {showTrafficNotification && (

                <div className="traffic-notification-overlay">

                    <div className="traffic-notification-popup">

                        {/* CLOSE BUTTON */}

                        <button
                            className="traffic-notification-close"
                            onClick={() =>
                                setShowTrafficNotification(false)
                            }
                        >
                            ✕
                        </button>


                        {/* HEADER */}

                        <div className="traffic-notification-header">

                            <div className="traffic-notification-icon">
                                🚨
                            </div>

                            <div>

                                <h2>
                                    TRAFFIC ALERT
                                </h2>

                                <p>
                                    AI CityServe Traffic Monitoring System
                                </p>

                            </div>

                        </div>


                        {/* ALERT CONTENT */}

                        <div className="traffic-notification-content">


                            {/* LOCATION */}

                            <div className="traffic-notification-row">

                                <span>
                                    📍 Location
                                </span>

                                <strong>
                                    {traffic.congestion_area || "Detecting..."}
                                </strong>

                            </div>


                            {/* SEVERITY */}

                            <div className="traffic-notification-row">

                                <span>
                                    ⚠️ Severity
                                </span>

                                <strong
                                    className={severityClass}
                                >
                                    {severity}
                                </strong>

                            </div>


                            {/* VEHICLES */}

                            <div className="traffic-notification-row">

                                <span>
                                    🚗 Vehicles
                                </span>

                                <strong>
                                    {traffic.active_users ?? "--"}
                                </strong>

                            </div>


                            {/* AVERAGE SPEED */}

                            <div className="traffic-notification-row">

                                <span>
                                    🏎 Average Speed
                                </span>

                                <strong>
                                    {traffic.average_speed != null
                                        ? `${traffic.average_speed} km/h`
                                        : "--"}
                                </strong>

                            </div>


                            {/* STATUS */}

                            <div className="traffic-notification-status">

                                <strong>
                                    🚨 Status
                                </strong>

                                <span>
                                    Immediate attention required
                                </span>

                            </div>


                        </div>


                        {/* FOOTER */}

                        <div className="traffic-notification-footer">
                        <button
    onClick={() => {
        setShowTrafficNotification(false);
        setAlertAcknowledged(true);
    }}
>
    Acknowledge Alert
</button>

                        </div>

                    </div>

                </div>

            )}


            {/* =================================================
                STANDARD HEADER
               ================================================= */}

            <header className="nav-bar">

                <div className="logo">
                    🏙 Smart City Complaint Portal
                </div>

                <button
                    className="home-btn"
                    onClick={() => navigate("/")}
                >
                    Home
                </button>

            </header>


            <div className="police-dashboard-container">


                {/* =================================================
                    DASHBOARD TITLE
                   ================================================= */}

                <h1>
                    🚓 AI CityServe Police Dashboard
                </h1>

                <hr />


                {/* =================================================
                    REAL-TIME RESPONSE LIFECYCLE
                   ================================================= */}

                <div className="response-lifecycle">

                    <div className="lifecycle-header">

                        <div>

                            <h2>
                                🚨 AI Traffic Response
                            </h2>

                            <p>
                                Real-time incident detection and emergency response
                            </p>

                        </div>

                        <div className="lifecycle-stage">

                            {stageText[responseStage]}

                        </div>

                    </div>


                    <div className="lifecycle-progress">

                        <div
                            className="lifecycle-progress-fill"
                            style={{
                                width:
                                    `${(stageNumber[responseStage] / 8) * 100}%`
                            }}
                        />

                    </div>


                    <div className="lifecycle-steps">


                        <div
                            className={
                                stageNumber[responseStage] >= 1
                                    ? "lifecycle-step completed"
                                    : "lifecycle-step"
                            }
                        >
                            <span>🚨</span>
                            <small>Detected</small>
                        </div>


                        <div
                            className={
                                stageNumber[responseStage] >= 2
                                    ? "lifecycle-step completed"
                                    : "lifecycle-step"
                            }
                        >
                            <span>🤖</span>
                            <small>AI Analysis</small>
                        </div>


                        <div
                            className={
                                stageNumber[responseStage] >= 3
                                    ? "lifecycle-step completed"
                                    : "lifecycle-step"
                            }
                        >
                            <span>⚠️</span>
                            <small>Severity</small>
                        </div>


                        <div
                            className={
                                stageNumber[responseStage] >= 4
                                    ? "lifecycle-step completed"
                                    : "lifecycle-step"
                            }
                        >
                            <span>📍</span>
                            <small>Station</small>
                        </div>


                        <div
                            className={
                                stageNumber[responseStage] >= 5
                                    ? "lifecycle-step completed"
                                    : "lifecycle-step"
                            }
                        >
                            <span>👮</span>
                            <small>Unit Assigned</small>
                        </div>


                        <div
                            className={
                                stageNumber[responseStage] >= 6
                                    ? "lifecycle-step completed"
                                    : "lifecycle-step"
                            }
                        >
                            <span>📡</span>
                            <small>Dispatch</small>
                        </div>


                        <div
                            className={
                                stageNumber[responseStage] >= 7
                                    ? "lifecycle-step completed"
                                    : "lifecycle-step"
                            }
                        >
                            <span>🚔</span>
                            <small>En Route</small>
                        </div>


                        <div
                            className={
                                stageNumber[responseStage] >= 8
                                    ? "lifecycle-step completed"
                                    : "lifecycle-step"
                            }
                        >
                            <span>✅</span>
                            <small>Arrived</small>
                        </div>

                    </div>

                </div>


                {/* =================================================
                    TOP CARDS
                   ================================================= */}

                <div className="police-cards-row">


                    <div className="police-card">

                        <h3>
                            👥 Active Users
                        </h3>

                        <h1>
                            {traffic.active_users}
                        </h1>

                    </div>


                    <div className="police-card">

                        <h3>
                            🚦 Traffic Status
                        </h3>

                        <h2>

                            {
                                responseStage === "monitoring"

                                    ? "📡 Monitoring"

                                    : traffic.traffic_detected

                                        ? "🚨 Congestion"

                                        : "✅ Normal"
                            }

                        </h2>

                    </div>


                    <div className="police-card">

                        <h3>
                            📍 Clusters
                        </h3>

                        <h1>
                            {traffic.clusters.length}
                        </h1>

                    </div>


                </div>


                {/* =================================================
                    TRAFFIC ALERT
                   ================================================= */}

                <div className="police-alert-box">

                    <h2>
                        🚨 Traffic Response Status
                    </h2>

                    <p>
                        {alertMessage}
                    </p>

                </div>


                {/* =================================================
                    MAP + AI PANEL
                   ================================================= */}

                <div className="police-main-content">


                    {/* =================================================
                        MAP
                       ================================================= */}

                    <div className="police-map-section">

                        <h2>
                            🗺 Live Traffic Map
                        </h2>


                        <MapContainer

                            center={[
                                Number(traffic.users[0].latitude),
                                Number(traffic.users[0].longitude)
                            ]}

                            zoom={15}

                            className="police-leaflet-map"

                        >


                            <TileLayer
                                attribution="&copy; OpenStreetMap contributors"
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />


                            {/* USER MARKERS */}

                            {traffic.users.map((user, index) => (

                                <Marker

                                    key={index}

                                    icon={userIcon}

                                    position={[
                                        Number(user.latitude),
                                        Number(user.longitude)
                                    ]}

                                >

                                    <Popup>
                                        👤 {user.email}
                                    </Popup>

                                </Marker>

                            ))}


                            {/* POLICE ROUTE */}

                            {traffic.route &&
                                traffic.route.length > 0 &&
                                stageNumber[responseStage] >= 5 && (

                                    <Polyline
                                        positions={traffic.route}
                                        pathOptions={{
                                            color: "blue",
                                            weight: 6
                                        }}
                                    />

                                )
                            }


                            {/* MOVING POLICE VEHICLE */}

                            {vehiclePosition &&
                                responseStage === "enroute" && (

                                    <Marker

                                        position={vehiclePosition}

                                        icon={vehicleIcon}

                                    >

                                        <Popup>
                                            🚔 Police Vehicle — En Route
                                        </Popup>

                                    </Marker>

                                )
                            }


                            {/* ARRIVED VEHICLE */}

                            {vehiclePosition &&
                                responseStage === "arrived" && (

                                    <Marker

                                        position={vehiclePosition}

                                        icon={vehicleIcon}

                                    >

                                        <Popup>
                                            ✅ Police Vehicle Arrived
                                        </Popup>

                                    </Marker>

                                )
                            }


                            {/* POLICE STATION */}

                            {traffic.police_station !== "--" &&
                                policeStationPosition &&
                                stageNumber[responseStage] >= 4 && (

                                    <Marker

                                        icon={policeIcon}

                                        position={policeStationPosition}

                                    >

                                        <Popup>

                                            🚓 Police Station

                                            <br />

                                            {traffic.police_station}

                                        </Popup>

                                    </Marker>

                                )
                            }


                            {/* CONGESTION ZONE */}

                            {traffic.traffic_detected &&
                                traffic.clusters &&
                                traffic.clusters.length > 0 &&
                                stageNumber[responseStage] >= 1 && (

                                    <Circle

                                        center={[
                                            Number(
                                                traffic.clusters[0]
                                                    .center_latitude
                                            ),
                                            Number(
                                                traffic.clusters[0]
                                                    .center_longitude
                                            )
                                        ]}

                                        radius={120}

                                        pathOptions={{
                                            color: "red",
                                            fillColor: "red",
                                            fillOpacity: 0.25
                                        }}

                                    >

                                        <Popup>

                                            🚨 Congestion Zone

                                            <br />

                                            Users:{" "}

                                            {
                                                traffic.clusters[0]
                                                    .user_count
                                            }

                                        </Popup>

                                    </Circle>

                                )
                            }


                            {/* CONGESTION AREA MARKER */}

                            {traffic.route &&
                                traffic.route.length > 0 &&
                                stageNumber[responseStage] >= 1 && (

                                    <Marker

                                        icon={congestionIcon}

                                        position={
                                            traffic.route[
                                                traffic.route.length - 1
                                            ]
                                        }

                                    >

                                        <Popup>

                                            🚨 Congestion Area

                                            <br />

                                            {traffic.congestion_area}

                                        </Popup>

                                    </Marker>

                                )
                            }


                        </MapContainer>

                    </div>


                    {/* =================================================
                        AI ANALYSIS PANEL
                       ================================================= */}

                    <div className="police-ai-panel">


                        <h2>
                            🤖 AI Analysis
                        </h2>

                        <hr />


                        {/* CONGESTION AREA */}

                        <p>
                            <strong>
                                📍 Congestion Area
                            </strong>
                        </p>

                        <p>

                            {stageNumber[responseStage] >= 2

                                ? (
                                    traffic.congestion_area ||
                                    "Detecting..."
                                )

                                : "Waiting for AI detection..."}

                        </p>


                        <hr />


                        {/* TRAFFIC STATUS */}

                        <p>
                            <strong>
                                🚦 Traffic Status
                            </strong>
                        </p>

                        <p
                            className={
                                traffic.traffic_detected
                                    ? "police-status-text police-status-red"
                                    : "police-status-text police-status-green"
                            }
                        >

                            {stageNumber[responseStage] >= 1

                                ? traffic.traffic_detected
                                    ? "HIGH"
                                    : "NORMAL"

                                : "MONITORING"}

                        </p>


                        <hr />


                        {/* CONGESTION SCORE */}

                        <p>
                            <strong>
                                📊 Congestion Score
                            </strong>
                        </p>

                        <p>

                            {stageNumber[responseStage] >= 2

                                ? `${traffic.congestion_score || "--"}%`

                                : "--"}

                        </p>


                        <hr />


                        {/* SEVERITY */}

                        <p>
                            <strong>
                                ⚠️ Severity
                            </strong>
                        </p>

                        <p className={severityClass}>

                            {stageNumber[responseStage] >= 3

                                ? severity

                                : "Analyzing..."}

                        </p>


                        <hr />


                        {/* NEARBY USERS */}

                        <p>
                            <strong>
                                👥 Nearby Users
                            </strong>
                        </p>

                        <p>

                            {stageNumber[responseStage] >= 2

                                ? traffic.active_users

                                : "--"}

                        </p>


                        <hr />


                        {/* AVERAGE SPEED */}

                        <p>
                            <strong>
                                🚗 Average Speed
                            </strong>
                        </p>

                        <p>

                            {stageNumber[responseStage] >= 2

                                ? `${traffic.average_speed || "--"} km/h`

                                : "--"}

                        </p>


                        <hr />


                        {/* POLICE STATION */}

                        <p>
                            <strong>
                                🚓 Nearest Police Station
                            </strong>
                        </p>

                        <p>

                            {stageNumber[responseStage] >= 4

                                ? (
                                    <strong>
                                        {traffic.police_station}
                                    </strong>
                                )

                                : "Searching..."}

                        </p>


                        {stageNumber[responseStage] >= 4 && (

                            <>

                                <p>
                                    {traffic.police_address}
                                </p>

                                <p>

                                    {
                                        traffic.police_distance

                                            ? `${(
                                                traffic.police_distance / 1000
                                            ).toFixed(2)} km away`

                                            : "--"
                                    }

                                </p>

                            </>

                        )}


                        <hr />


                        {/* RESPONSE TIME */}

                        <p>
                            <strong>
                                ⏱ Estimated Response Time
                            </strong>
                        </p>

                        <p>

                            {stageNumber[responseStage] >= 4

                                ? `${traffic.response_time || "--"} min`

                                : "--"}

                        </p>


                        <hr />


                        {/* POLICE DISPATCH */}

                        <h3>
                            🚓 Police Dispatch
                        </h3>


                        {/* OFFICER */}

                        <div className="police-dispatch-box">

                            <p>
                                <strong>
                                    👮 Officer
                                </strong>
                            </p>

                            <p>

                                {stageNumber[responseStage] >= 5

                                    ? traffic.assigned_officer

                                    : "Waiting for assignment..."}

                            </p>

                        </div>


                        {/* VEHICLE */}

                        <div className="police-dispatch-box">

                            <p>
                                <strong>
                                    🚔 Vehicle
                                </strong>
                            </p>

                            <p>

                                {stageNumber[responseStage] >= 5

                                    ? traffic.assigned_vehicle

                                    : "Not assigned"}

                            </p>

                        </div>


                        {/* DISPATCH STATUS */}

                        <div
                            className={
                                stageNumber[responseStage] >= 6

                                    ? "police-dispatch-box police-dispatch-status-box"

                                    : "police-dispatch-box"
                            }
                        >

                            <p>
                                <strong>
                                    📡 Status
                                </strong>
                            </p>

                            <p className="police-status-text police-status-green">

                                {stageNumber[responseStage] >= 6

                                    ? traffic.dispatch_status

                                    : "STANDBY"}

                            </p>

                        </div>


                        <hr />


                        {/* CURRENT RESPONSE */}

                        <p>
                            <strong>
                                📡 Current Response
                            </strong>
                        </p>

                        <p className="police-status-text">

                            {stageText[responseStage]}

                        </p>


                        <hr />


                        {/* ALERT STATUS */}

                        <p>
                            <strong>
                                ✅ Alert Status
                            </strong>
                        </p>

                        <p>

                            {stageNumber[responseStage] >= 6

                                ? "ALERT SENT"

                                : "NO ALERT"}

                        </p>


                    </div>

                </div>

            </div>


            {/* =================================================
                STANDARD FOOTER
               ================================================= */}

            <footer className="footer">

                © 2026 Smart City Portal | All Rights Reserved

            </footer>


        </div>

    );

}

export default PoliceDashboard;