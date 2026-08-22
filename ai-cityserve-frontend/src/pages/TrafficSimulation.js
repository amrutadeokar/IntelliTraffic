
// import { useEffect, useRef, useState } from "react";

// import {
//   MapContainer,
//   TileLayer,
//   Polyline,
//   Marker,
//   useMap,
// } from "react-leaflet";

// import L from "leaflet";

// import "leaflet/dist/leaflet.css";
// import "./TrafficSimulation.css";

// // =========================================================
// // CONSTANTS
// // =========================================================

// const TOTAL_VEHICLES = 26;

// const SPAWN_INTERVAL = 700;

// // =========================================================
// // VEHICLE SAFETY
// // =========================================================

// const MIN_VEHICLE_GAP = 32;

// const SAFE_DISTANCE = 50;

// const INTERSECTION_SAFETY_DISTANCE = 38;

// const VEHICLE_LENGTH = 12;

// // =========================================================
// // DESTINATION
// // =========================================================

// const DESTINATION_DISTANCE = 45;

// // =========================================================
// // SPEED
// // =========================================================

// const MIN_SPEED = 25;

// const MAX_SPEED = 40;

// const SPEED_MULTIPLIER = 2.5;

// // =========================================================
// // CONGESTION AREA
// // =========================================================

// const CONGESTION_DISTANCE = 100;

// // =========================================================
// // CONGESTION ANALYSIS
// // =========================================================

// const METRICS_UPDATE_INTERVAL = 350;

// const MIN_DENSITY_VEHICLES = 3;

// // =========================================================
// // ROAD COLORING
// // =========================================================
// //
// // The road is divided into small segments.
// //
// // Each segment checks the vehicles actually present
// // around that part of the road.
// //
// // Normal       = BLUE
// // Beginning    = YELLOW
// // Growing      = ORANGE
// // Heavy        = RED
// //
// // These values affect ONLY visual road coloring.
// // They do not affect vehicle movement.
// //

// const ROAD_SEGMENT_LENGTH = 70;

// const ROAD_COLOR_UPDATE_INTERVAL = 250;

// const ROAD_VEHICLE_RADIUS = 45;

// // =========================================================
// // VEHICLE TYPES
// // =========================================================

// const VEHICLE_TYPES = [
//   "car",
//   "car",
//   "car",
//   "taxi",
//   "car",
//   "bus",
//   "car",
//   "truck",
// ];

// // =========================================================
// // MAP RESIZE
// // =========================================================

// function MapResizeHandler() {
//   const map = useMap();

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       map.invalidateSize();
//     }, 300);

//     return () => {
//       clearTimeout(timer);
//     };
//   }, [map]);

//   return null;
// }

// // =========================================================
// // VEHICLE ICON
// // =========================================================

// function createVehicleIcon(type, heading = 0) {
//   let width = 22;
//   let height = 38;

//   let bodyColor = "#2563eb";

//   if (type === "taxi") {
//     bodyColor = "#f59e0b";
//   }

//   if (type === "bus") {
//     width = 27;
//     height = 48;
//     bodyColor = "#059669";
//   }

//   if (type === "truck") {
//     width = 26;
//     height = 43;
//     bodyColor = "#64748b";
//   }

//   const html = `
//     <div
//       style="
//         position: relative;
//         width: ${width}px;
//         height: ${height}px;

//         transform:
//           translate(-50%, -50%)
//           rotate(${heading}deg);

//         transform-origin: center center;

//         transition:
//           transform 0.08s linear;
//       "
//     >

//       <div
//         style="
//           position: absolute;
//           width: ${width - 3}px;
//           height: ${height - 3}px;
//           left: 3px;
//           top: 4px;

//           border-radius: 8px;

//           background:
//             rgba(0,0,0,0.28);

//           filter: blur(3px);
//         "
//       ></div>

//       <div
//         style="
//           position: absolute;

//           width: 100%;
//           height: 100%;

//           border-radius: 8px;

//           background:
//             linear-gradient(
//               90deg,
//               #111827,
//               ${bodyColor},
//               #111827
//             );

//           border:
//             1px solid
//             rgba(0,0,0,0.6);

//           box-shadow:
//             inset
//             1px 0 2px
//             rgba(255,255,255,0.35),

//             0 3px 6px
//             rgba(0,0,0,0.35);
//         "
//       >

//         <div
//           style="
//             position: absolute;

//             left: 4px;
//             right: 4px;

//             top: 8px;

//             height: 9px;

//             border-radius: 4px;

//             background:
//               linear-gradient(
//                 135deg,
//                 #dbeafe,
//                 #334155
//               );

//             border:
//               1px solid
//               rgba(255,255,255,0.4);
//           "
//         ></div>

//         <div
//           style="
//             position: absolute;

//             left: 4px;
//             right: 4px;

//             top: 20px;

//             height: 7px;

//             border-radius: 3px;

//             background:
//               linear-gradient(
//                 135deg,
//                 #64748b,
//                 #0f172a
//               );
//           "
//         ></div>

//         <div
//           style="
//             position: absolute;

//             left: 3px;
//             top: 3px;

//             width: 4px;
//             height: 3px;

//             border-radius: 2px;

//             background:
//               #fff7c2;

//             box-shadow:
//               0 0 5px
//               #fff7c2;
//           "
//         ></div>

//         <div
//           style="
//             position: absolute;

//             right: 3px;
//             top: 3px;

//             width: 4px;
//             height: 3px;

//             border-radius: 2px;

//             background:
//               #fff7c2;

//             box-shadow:
//               0 0 5px
//               #fff7c2;
//           "
//         ></div>

//         <div
//           style="
//             position: absolute;

//             left: 3px;
//             bottom: 3px;

//             width: 4px;
//             height: 3px;

//             border-radius: 2px;

//             background:
//               #ef4444;
//           "
//         ></div>

//         <div
//           style="
//             position: absolute;

//             right: 3px;
//             bottom: 3px;

//             width: 4px;
//             height: 3px;

//             border-radius: 2px;

//             background:
//               #ef4444;
//           "
//         ></div>

//         ${
//           type === "taxi"
//             ? `
//               <div
//                 style="
//                   position: absolute;

//                   top: -5px;
//                   left: 50%;

//                   transform:
//                     translateX(-50%);

//                   background:
//                     #fef08a;

//                   color:
//                     #111827;

//                   font-size:
//                     5px;

//                   font-weight:
//                     800;

//                   padding:
//                     2px 3px;

//                   border-radius:
//                     2px;

//                   white-space:
//                     nowrap;
//                 "
//               >
//                 TAXI
//               </div>
//             `
//             : ""
//         }

//       </div>

//     </div>
//   `;

//   return L.divIcon({
//     html,

//     className:
//       "traffic-vehicle-icon",

//     iconSize: [
//       width,
//       height,
//     ],

//     iconAnchor: [
//       width / 2,
//       height / 2,
//     ],
//   });
// }

// // =========================================================
// // HAVERSINE DISTANCE
// // =========================================================

// function distanceBetweenPoints(
//   point1,
//   point2
// ) {
//   const R = 6371000;

//   const lat1 =
//     point1[0] *
//     Math.PI /
//     180;

//   const lat2 =
//     point2[0] *
//     Math.PI /
//     180;

//   const dLat =
//     (point2[0] - point1[0]) *
//     Math.PI /
//     180;

//   const dLon =
//     (point2[1] - point1[1]) *
//     Math.PI /
//     180;

//   const a =
//     Math.sin(dLat / 2) *
//       Math.sin(dLat / 2) +

//     Math.cos(lat1) *
//       Math.cos(lat2) *

//     Math.sin(dLon / 2) *
//       Math.sin(dLon / 2);

//   const c =
//     2 *
//     Math.atan2(
//       Math.sqrt(a),
//       Math.sqrt(1 - a)
//     );

//   return R * c;
// }

// // =========================================================
// // PREPARE ROUTE
// // =========================================================

// function prepareRoute(
//   coordinates
// ) {
//   const points = [];

//   let totalDistance = 0;

//   for (
//     let i = 0;
//     i < coordinates.length;
//     i++
//   ) {
//     if (i > 0) {
//       totalDistance +=
//         distanceBetweenPoints(
//           coordinates[i - 1],
//           coordinates[i]
//         );
//     }

//     points.push({
//       lat:
//         coordinates[i][0],

//       lon:
//         coordinates[i][1],

//       distance:
//         totalDistance,
//     });
//   }

//   return {
//     points,
//     totalDistance,
//   };
// }

// // =========================================================
// // GET POSITION ON ROUTE
// // =========================================================

// function getPositionOnRoute(
//   route,
//   distance
// ) {
//   if (
//     !route ||
//     !route.points ||
//     route.points.length < 2
//   ) {
//     return null;
//   }

//   const points =
//     route.points;

//   const maxDistance =
//     route.totalDistance;

//   const targetDistance =
//     Math.max(
//       0,
//       Math.min(
//         distance,
//         maxDistance
//       )
//     );

//   let index = 0;

//   for (
//     let i = 0;
//     i < points.length - 1;
//     i++
//   ) {
//     if (
//       targetDistance >=
//         points[i].distance &&
//       targetDistance <=
//         points[i + 1].distance
//     ) {
//       index = i;
//       break;
//     }
//   }

//   const current =
//     points[index];

//   const next =
//     points[
//       Math.min(
//         index + 1,
//         points.length - 1
//       )
//     ];

//   const segmentDistance =
//     next.distance -
//     current.distance;

//   let fraction = 0;

//   if (
//     segmentDistance > 0
//   ) {
//     fraction =
//       (
//         targetDistance -
//         current.distance
//       ) /
//       segmentDistance;
//   }

//   const lat =
//     current.lat +
//     (
//       next.lat -
//       current.lat
//     ) *
//       fraction;

//   const lon =
//     current.lon +
//     (
//       next.lon -
//       current.lon
//     ) *
//       fraction;

//   const heading =
//     Math.atan2(
//       next.lon -
//         current.lon,

//       next.lat -
//         current.lat
//     ) *
//     180 /
//     Math.PI;

//   return {
//     lat,
//     lon,
//     heading,
//   };
// }

// // =========================================================
// // GET TARGET ROAD TRAFFIC
// // =========================================================

// function getTargetRoadTraffic(
//   routes,
//   currentVehicles,
//   currentPositions,
//   latitude,
//   longitude
// ) {
//   let busiestRouteIndex =
//     null;

//   let busiestCount = 0;

//   routes.forEach(
//     (_, routeIndex) => {

//       const count =
//         currentVehicles.filter(
//           vehicle => {

//             if (
//               vehicle.routeIndex !==
//               routeIndex
//             ) {
//               return false;
//             }

//             const position =
//               currentPositions.get(
//                 vehicle.id
//               );

//             if (!position) {
//               return false;
//             }

//             return (
//               distanceBetweenPoints(
//                 [
//                   position.lat,
//                   position.lon,
//                 ],
//                 [
//                   latitude,
//                   longitude,
//                 ]
//               ) <=
//               CONGESTION_DISTANCE
//             );
//           }
//         ).length;

//       if (
//         count >
//         busiestCount
//       ) {
//         busiestCount =
//           count;

//         busiestRouteIndex =
//           routeIndex;
//       }
//     }
//   );

//   const localVehicles =
//     currentVehicles.filter(
//       vehicle => {

//         if (
//           vehicle.routeIndex !==
//           busiestRouteIndex
//         ) {
//           return false;
//         }

//         const position =
//           currentPositions.get(
//             vehicle.id
//           );

//         if (!position) {
//           return false;
//         }

//         return (
//           distanceBetweenPoints(
//             [
//               position.lat,
//               position.lon,
//             ],
//             [
//               latitude,
//               longitude,
//             ]
//           ) <=
//           CONGESTION_DISTANCE
//         );
//       }
//     );

//   const stoppedVehicleCount =
//     localVehicles.filter(
//       vehicle =>
//         vehicle.currentSpeed <= 2
//     ).length;

//   const movingLocalVehicles =
//     localVehicles.filter(
//       vehicle =>
//         !vehicle.finished &&
//         vehicle.currentSpeed > 2
//     );

//   const averageLocalSpeed =
//     movingLocalVehicles.length >
//     0
//       ? movingLocalVehicles.reduce(
//           (
//             sum,
//             vehicle
//           ) =>
//             sum +
//             Math.max(
//               0,
//               vehicle.currentSpeed
//             ),
//           0
//         ) /
//         movingLocalVehicles.length
//       : 0;

//   return {
//     routeIndex:
//       busiestRouteIndex,

//     vehicleCount:
//       busiestCount,

//     stoppedVehicleCount,

//     averageSpeed:
//       averageLocalSpeed,
//   };
// }

// // =========================================================
// // ROAD SEGMENT COLOR
// // =========================================================
// //
// // This is the new visual traffic logic.
// //
// // IMPORTANT:
// // It does NOT modify vehicle movement.
// //
// // It only looks at vehicles that are already moving
// // in the simulation and decides how the corresponding
// // road segment should look.
// //

// function getRoadTrafficColor(
//   vehicleCount,
//   stoppedVehicleCount,
//   averageSpeed
// ) {
//   // -------------------------------------------------------
//   // NO VEHICLES
//   // -------------------------------------------------------

//   if (
//     vehicleCount === 0
//   ) {
//     return "#2563eb";
//   }

//   // -------------------------------------------------------
//   // HEAVY TRAFFIC
//   //
//   // Many vehicles + very low speed
//   // -------------------------------------------------------

//   if (
//     stoppedVehicleCount >= 4 ||
//     (
//       vehicleCount >= 6 &&
//       averageSpeed < 12
//     )
//   ) {
//     return "#dc2626";
//   }

//   // -------------------------------------------------------
//   // GROWING CONGESTION
//   // -------------------------------------------------------

//   if (
//     stoppedVehicleCount >= 3 ||
//     (
//       vehicleCount >= 5 &&
//       averageSpeed < 18
//     )
//   ) {
//     return "#f97316";
//   }

//   // -------------------------------------------------------
//   // EARLY CONGESTION
//   //
//   // This is where the road begins changing color
//   // as vehicles start slowing/stopping.
//   // -------------------------------------------------------

//   if (
//     stoppedVehicleCount >= 1 ||
//     (
//       vehicleCount >= 4 &&
//       averageSpeed < 23
//     )
//   ) {
//     return "#facc15";
//   }

//   // -------------------------------------------------------
//   // NORMAL
//   // -------------------------------------------------------

//   return "#2563eb";
// }

// // =========================================================
// // CREATE COLORED ROAD SEGMENTS
// // =========================================================
// //
// // Each route is split into small pieces.
// //
// // For every piece we find vehicles whose route-distance
// // is close to that piece.
// //
// // This allows:
// //
// // BLUE -> YELLOW -> ORANGE -> RED
// //
// // to appear only where the traffic is actually building.
// //

// function getColoredRoadSegments(
//   route,
//   routeIndex,
//   currentVehicles
// ) {
//   if (
//     !route ||
//     !route.points ||
//     route.points.length < 2
//   ) {
//     return [];
//   }

//   const result = [];

//   // -------------------------------------------------------
//   // CREATE DISTANCE-BASED SEGMENTS
//   // -------------------------------------------------------

//   let segmentStart = 0;

//   while (
//     segmentStart <
//     route.totalDistance
//   ) {
//     const segmentEnd =
//       Math.min(
//         segmentStart +
//           ROAD_SEGMENT_LENGTH,
//         route.totalDistance
//       );

//     // -----------------------------------------------------
//     // FIND VEHICLES AROUND THIS ROAD SEGMENT
//     // -----------------------------------------------------

//     const segmentCenter =
//       (
//         segmentStart +
//         segmentEnd
//       ) / 2;

//     const segmentVehicles =
//       currentVehicles.filter(
//         vehicle => {

//           if (
//             vehicle.routeIndex !==
//             routeIndex
//           ) {
//             return false;
//           }

//           const vehicleDistance =
//             vehicle.distance;

//           return (
//             vehicleDistance >=
//               segmentStart -
//                 ROAD_VEHICLE_RADIUS &&

//             vehicleDistance <=
//               segmentEnd +
//                 ROAD_VEHICLE_RADIUS
//           );
//         }
//       );

//     // -----------------------------------------------------
//     // VEHICLES ACTUALLY STOPPING
//     // -----------------------------------------------------

//     const stoppedVehicles =
//       segmentVehicles.filter(
//         vehicle =>
//           vehicle.currentSpeed <= 2
//       );

//     // -----------------------------------------------------
//     // AVERAGE SPEED
//     // -----------------------------------------------------

//     const movingVehicles =
//       segmentVehicles.filter(
//         vehicle =>
//           !vehicle.finished &&
//           vehicle.currentSpeed > 0
//       );

//     const averageSpeed =
//       movingVehicles.length > 0
//         ? movingVehicles.reduce(
//             (
//               total,
//               vehicle
//             ) =>
//               total +
//               vehicle.currentSpeed,
//             0
//           ) /
//           movingVehicles.length
//         : 0;

//     // -----------------------------------------------------
//     // GET COLOR
//     // -----------------------------------------------------

//     const color =
//       getRoadTrafficColor(
//         segmentVehicles.length,
//         stoppedVehicles.length,
//         averageSpeed
//       );

//     // -----------------------------------------------------
//     // GET ACTUAL GEOMETRY FOR THIS DISTANCE RANGE
//     // -----------------------------------------------------

//     const positions = [];

//     // Find the first route point inside/near segment
//     for (
//       let i = 0;
//       i < route.points.length;
//       i++
//     ) {
//       const point =
//         route.points[i];

//       if (
//         point.distance >=
//           segmentStart &&
//         point.distance <=
//           segmentEnd
//       ) {
//         positions.push([
//           point.lat,
//           point.lon,
//         ]);
//       }
//     }

//     // -----------------------------------------------------
//     // ADD EXACT START POSITION
//     // -----------------------------------------------------

//     const startPosition =
//       getPositionOnRoute(
//         route,
//         segmentStart
//       );

//     if (
//       startPosition
//     ) {
//       positions.unshift([
//         startPosition.lat,
//         startPosition.lon,
//       ]);
//     }

//     // -----------------------------------------------------
//     // ADD EXACT END POSITION
//     // -----------------------------------------------------

//     const endPosition =
//       getPositionOnRoute(
//         route,
//         segmentEnd
//       );

//     if (
//       endPosition
//     ) {
//       positions.push([
//         endPosition.lat,
//         endPosition.lon,
//       ]);
//     }

//     // -----------------------------------------------------
//     // REMOVE DUPLICATE ADJACENT POINTS
//     // -----------------------------------------------------

//     const cleanPositions =
//       positions.filter(
//         (point, index) => {

//           if (
//             index === 0
//           ) {
//             return true;
//           }

//           const previous =
//             positions[index - 1];

//           return (
//             point[0] !==
//               previous[0] ||
//             point[1] !==
//               previous[1]
//           );
//         }
//       );

//     if (
//       cleanPositions.length >= 2
//     ) {
//       result.push({
//         key:
//           `${routeIndex}-${Math.round(
//             segmentStart
//           )}`,

//         positions:
//           cleanPositions,

//         color,

//         vehicleCount:
//           segmentVehicles.length,

//         stoppedVehicleCount:
//           stoppedVehicles.length,

//         averageSpeed,
//       });
//     }

//     segmentStart =
//       segmentEnd;
//   }

//   return result;
// }

// // =========================================================
// // MAIN COMPONENT
// // =========================================================

// function TrafficSimulation({
//   latitude,
//   longitude,
//   onComplete,
// }) {

//   // =======================================================
//   // STATE
//   // =======================================================

//   const [
//     routes,
//     setRoutes,
//   ] = useState([]);

//   const [
//     vehicles,
//     setVehicles,
//   ] = useState([]);

//   const [
//     loading,
//     setLoading,
//   ] = useState(true);

//   const [
//     simulationComplete,
//     setSimulationComplete,
//   ] = useState(false);

//   const [
//     message,
//     setMessage,
//   ] = useState(
//     "Preparing traffic simulation..."
//   );

//   const [
//     currentVehicle,
//     setCurrentVehicle,
//   ] = useState(0);

//   const [
//     trafficMetrics,
//     setTrafficMetrics,
//   ] = useState({
//     level: "LOW",
//     score: 0,
//     averageSpeed: 0,
//     vehiclesInArea: 0,
//     stoppedVehicles: 0,
//     density: 0,
//     totalVehicles: 0,
//   });

//   // =======================================================
//   // ROAD COLOR STATE
//   // =======================================================

//   const [
//     roadTrafficSegments,
//     setRoadTrafficSegments,
//   ] = useState([]);

//   // =======================================================
//   // REFS
//   // =======================================================

//   const routeRef =
//     useRef([]);

//   const vehiclesRef =
//     useRef([]);

//   const animationRef =
//     useRef(null);

//   const lastTimeRef =
//     useRef(null);

//   const positionsRef =
//     useRef(
//       new Map()
//     );

//   const lastMetricsUpdateRef =
//     useRef(0);

//   const lastRoadColorUpdateRef =
//     useRef(0);

//   // =======================================================
//   // CREATE REAL ROAD ROUTES
//   // =======================================================

//   useEffect(() => {

//     if (
//       latitude == null ||
//       longitude == null
//     ) {
//       return;
//     }

//     let cancelled =
//       false;

//     const createRoutes =
//       async () => {

//         try {

//           setLoading(
//             true
//           );

//           setMessage(
//             "Finding nearby roads..."
//           );

//           const destination = [
//             latitude,
//             longitude,
//           ];

//           const origins = [

//             [
//               latitude + 0.008,
//               longitude,
//             ],

//             [
//               latitude - 0.008,
//               longitude,
//             ],

//             [
//               latitude,
//               longitude + 0.008,
//             ],

//             [
//               latitude,
//               longitude - 0.008,
//             ],

//             [
//               latitude + 0.006,
//               longitude + 0.005,
//             ],

//             [
//               latitude - 0.006,
//               longitude - 0.005,
//             ],

//           ];

//           const routePromises =
//             origins.map(
//               async (
//                 [
//                   originLat,
//                   originLon,
//                 ]
//               ) => {

//                 try {

//                   const url =
//                     `https://router.project-osrm.org/route/v1/driving/` +
//                     `${originLon},${originLat};` +
//                     `${destination[1]},${destination[0]}` +
//                     `?overview=full&geometries=geojson`;

//                   const response =
//                     await fetch(
//                       url
//                     );

//                   if (
//                     !response.ok
//                   ) {
//                     return null;
//                   }

//                   const data =
//                     await response.json();

//                   if (
//                     !data.routes ||
//                     data.routes.length ===
//                       0
//                   ) {
//                     return null;
//                   }

//                   const coordinates =
//                     data.routes[0]
//                       .geometry
//                       .coordinates
//                       .map(
//                         ([
//                           lon,
//                           lat,
//                         ]) => [
//                           lat,
//                           lon,
//                         ]
//                       );

//                   if (
//                     coordinates.length <
//                     2
//                   ) {
//                     return null;
//                   }

//                   return prepareRoute(
//                     coordinates
//                   );

//                 } catch {

//                   return null;

//                 }

//               }
//             );

//           const generatedRoutes =
//             await Promise.all(
//               routePromises
//             );

//           const validRoutes =
//             generatedRoutes.filter(
//               route =>
//                 route &&
//                 route.points.length >=
//                   2
//             );

//           if (
//             cancelled
//           ) {
//             return;
//           }

//           if (
//             validRoutes.length ===
//             0
//           ) {
//             throw new Error(
//               "No road routes found"
//             );
//           }

//           routeRef.current =
//             validRoutes;

//           setRoutes(
//             validRoutes
//           );

//           setLoading(
//             false
//           );

//           setMessage(
//             "Road network ready. Vehicles entering traffic..."
//           );

//         } catch (error) {

//           console.error(
//             "Traffic simulation route error:",
//             error
//           );

//           if (
//             !cancelled
//           ) {

//             setMessage(
//               "Unable to find nearby roads."
//             );

//           }

//         }

//       };

//     createRoutes();

//     return () => {
//       cancelled = true;
//     };

//   }, [
//     latitude,
//     longitude,
//   ]);

//   // =========================================================
//   // CREATE VEHICLE
//   // =========================================================

//   const createVehicle = (
//     id,
//     routeIndex
//   ) => {

//     const type =
//       VEHICLE_TYPES[
//         (id - 1) %
//           VEHICLE_TYPES.length
//       ];

//     return {

//       id,

//       type,

//       routeIndex,

//       distance: 0,

//       speed:
//         MIN_SPEED +
//         Math.random() *
//           (
//             MAX_SPEED -
//             MIN_SPEED
//           ),

//       currentSpeed: 0,

//       finished: false,

//       stoppedByTraffic: false,

//     };

//   };

//   // =========================================================
//   // GET VEHICLE POSITION
//   // =========================================================

//   const getVehiclePosition =
//     vehicle => {

//       const route =
//         routeRef.current[
//           vehicle.routeIndex
//         ];

//       if (
//         !route
//       ) {
//         return null;
//       }

//       return getPositionOnRoute(
//         route,
//         vehicle.distance
//       );

//     };

//   // =========================================================
//   // REAL-TIME CONGESTION ANALYSIS
//   // =========================================================

//   const calculateTrafficMetrics =
//     (
//       currentVehicles,
//       currentPositions
//     ) => {

//       if (
//         currentVehicles.length ===
//         0
//       ) {

//         return {
//           level: "LOW",
//           score: 0,
//           averageSpeed: 0,
//           vehiclesInArea: 0,
//           stoppedVehicles: 0,
//           density: 0,
//           totalVehicles: 0,
//         };

//       }

//       const vehiclesInArea =
//         currentVehicles.filter(
//           vehicle => {

//             const position =
//               currentPositions.get(
//                 vehicle.id
//               );

//             if (
//               !position
//             ) {
//               return false;
//             }

//             const distance =
//               distanceBetweenPoints(
//                 [
//                   position.lat,
//                   position.lon,
//                 ],
//                 [
//                   latitude,
//                   longitude,
//                 ]
//               );

//             return (
//               distance <=
//               CONGESTION_DISTANCE
//             );

//           }
//         );

//       const stoppedVehicles =
//         currentVehicles.filter(
//           vehicle => {

//             return (
//               vehicle.finished ||
//               vehicle.stoppedByTraffic ||
//               vehicle.currentSpeed <=
//                 2
//             );

//           }
//         );

//       const movingVehicles =
//         currentVehicles.filter(
//           vehicle =>
//             !vehicle.finished
//         );

//       let averageSpeed =
//         0;

//       if (
//         movingVehicles.length >
//         0
//       ) {

//         const speedSum =
//           movingVehicles.reduce(
//             (
//               total,
//               vehicle
//             ) => {

//               return (
//                 total +
//                 Math.max(
//                   0,
//                   vehicle.currentSpeed
//                 )
//               );

//             },
//             0
//           );

//         averageSpeed =
//           speedSum /
//           movingVehicles.length;

//       }

//       const density =
//         vehiclesInArea.length /
//         (
//           CONGESTION_DISTANCE /
//           100
//         );

//       const vehicleCountScore =
//         Math.min(
//           100,
//           (
//             vehiclesInArea.length /
//             10
//           ) *
//             100
//         );

//       let speedScore =
//         0;

//       if (
//         movingVehicles.length >
//         0
//       ) {

//         const normalizedSpeed =
//           Math.min(
//             1,
//             Math.max(
//               0,
//               averageSpeed /
//                 MAX_SPEED
//             )
//           );

//         speedScore =
//           (
//             1 -
//             normalizedSpeed
//           ) *
//           100;

//       }

//       const stoppedScore =
//         currentVehicles.length >
//         0
//           ? (
//               stoppedVehicles.length /
//               currentVehicles.length
//             ) *
//             100
//           : 0;

//       const densityScore =
//         Math.min(
//           100,
//           (
//             vehiclesInArea.length /
//             12
//           ) *
//             100
//         );

//       const score =
//         (
//           vehicleCountScore *
//           0.25
//         ) +

//         (
//           speedScore *
//           0.25
//         ) +

//         (
//           stoppedScore *
//           0.35
//         ) +

//         (
//           densityScore *
//           0.15
//         );

//       let level =
//         "LOW";

//       if (
//         score >=
//         75
//       ) {

//         level =
//           "HEAVY CONGESTION";

//       } else if (
//         score >=
//         55
//       ) {

//         level =
//           "HIGH";

//       } else if (
//         score >=
//         30
//       ) {

//         level =
//           "MODERATE";

//       } else {

//         level =
//           "LOW";

//       }

//       return {

//         level,

//         score:
//           Math.round(
//             score
//           ),

//         averageSpeed:
//           Math.round(
//             averageSpeed *
//               10
//           ) / 10,

//         vehiclesInArea:
//           vehiclesInArea.length,

//         stoppedVehicles:
//           stoppedVehicles.length,

//         density:
//           Math.round(
//             density *
//               10
//           ) / 10,

//         totalVehicles:
//           currentVehicles.length,

//       };

//     };

//   // =========================================================
//   // GET TRAFFIC LEVEL COLOR
//   // =========================================================

//   const getTrafficColor =
//     level => {

//       if (
//         level ===
//         "HEAVY CONGESTION"
//       ) {
//         return "#dc2626";
//       }

//       if (
//         level ===
//         "HIGH"
//       ) {
//         return "#ea580c";
//       }

//       if (
//         level ===
//         "MODERATE"
//       ) {
//         return "#ca8a04";
//       }

//       return "#16a34a";

//     };

//   // =========================================================
//   // SIMULATION
//   // =========================================================

//   useEffect(() => {

//     if (
//       loading ||
//       routes.length ===
//         0
//     ) {
//       return;
//     }

//     vehiclesRef.current =
//       [];

//     positionsRef.current =
//       new Map();

//     setVehicles(
//       []
//     );

//     setRoadTrafficSegments(
//       []
//     );

//     setCurrentVehicle(
//       0
//     );

//     setSimulationComplete(
//       false
//     );

//     lastTimeRef.current =
//       null;

//     lastMetricsUpdateRef.current =
//       0;

//     lastRoadColorUpdateRef.current =
//       0;

//     setTrafficMetrics({
//       level: "LOW",
//       score: 0,
//       averageSpeed: 0,
//       vehiclesInArea: 0,
//       stoppedVehicles: 0,
//       density: 0,
//       totalVehicles: 0,
//     });

//     let spawned =
//       0;

//     let spawnTimer =
//       null;

//     const chooseRoute =
//       () => {

//         const routeCount =
//           routeRef.current.length;

//         if (
//           routeCount ===
//           0
//         ) {
//           return 0;
//         }

//         return (
//           spawned %
//           routeCount
//         );

//       };

//     const spawnVehicle =
//       () => {

//         if (
//           spawned >=
//           TOTAL_VEHICLES
//         ) {
//           return;
//         }

//         spawned++;

//         const routeIndex =
//           chooseRoute();

//         const vehicle =
//           createVehicle(
//             spawned,
//             routeIndex
//           );

//         const vehiclesOnSameRoute =
//           vehiclesRef.current.filter(
//             other =>
//               other.routeIndex ===
//               routeIndex
//           );

//         if (
//           vehiclesOnSameRoute.length >
//           0
//         ) {

//           const closestToStart =
//             Math.min(
//               ...vehiclesOnSameRoute.map(
//                 other =>
//                   other.distance
//               )
//             );

//           vehicle.distance =
//             Math.max(
//               0,
//               closestToStart -
//                 MIN_VEHICLE_GAP -
//                 10
//             );

//         }

//         vehiclesRef.current = [
//           ...vehiclesRef.current,
//           vehicle,
//         ];

//         setVehicles([
//           ...vehiclesRef.current,
//         ]);

//         setCurrentVehicle(
//           spawned
//         );

//         setMessage(
//           `Vehicle ${spawned} entering road ${routeIndex + 1}...`
//         );

//         if (
//           spawned >=
//           TOTAL_VEHICLES
//         ) {

//           clearInterval(
//             spawnTimer
//           );

//           setMessage(
//             "All 26 vehicles have entered the road network."
//           );

//         }

//       };

//     spawnVehicle();

//     spawnTimer =
//       setInterval(
//         spawnVehicle,
//         SPAWN_INTERVAL
//       );

//     const animate =
//       timestamp => {

//         if (
//           !lastTimeRef.current
//         ) {

//           lastTimeRef.current =
//             timestamp;

//         }

//         const delta =
//           Math.min(
//             timestamp -
//               lastTimeRef.current,
//             100
//           );

//         lastTimeRef.current =
//           timestamp;

//         const currentVehicles =
//           [
//             ...vehiclesRef.current,
//           ];

//         // ===================================================
//         // STEP 1
//         // CURRENT REAL POSITIONS
//         // ===================================================

//         const currentPositions =
//           new Map();

//         currentVehicles.forEach(
//           vehicle => {

//             const position =
//               getVehiclePosition(
//                 vehicle
//               );

//             if (
//               position
//             ) {

//               currentPositions.set(
//                 vehicle.id,
//                 position
//               );

//             }

//           }
//         );

//         positionsRef.current =
//           currentPositions;

//         // ===================================================
//         // STEP 2
//         // UPDATE VEHICLES
//         // ===================================================

//         const updated =
//           currentVehicles.map(
//             vehicle => {

//               if (
//                 vehicle.finished
//               ) {

//                 return {
//                   ...vehicle,

//                   currentSpeed:
//                     0,

//                   stoppedByTraffic:
//                     true,
//                 };

//               }

//               const route =
//                 routeRef.current[
//                   vehicle.routeIndex
//                 ];

//               if (
//                 !route
//               ) {
//                 return vehicle;
//               }

//               const myPosition =
//                 currentPositions.get(
//                   vehicle.id
//                 );

//               if (
//                 !myPosition
//               ) {
//                 return vehicle;
//               }

//               let closestVehicleAhead =
//                 null;

//               let closestRouteGap =
//                 Infinity;

//               currentVehicles.forEach(
//                 other => {

//                   if (
//                     other.id ===
//                     vehicle.id
//                   ) {
//                     return;
//                   }

//                   if (
//                     other.routeIndex !==
//                     vehicle.routeIndex
//                   ) {
//                     return;
//                   }

//                   const routeGap =
//                     other.distance -
//                     vehicle.distance;

//                   if (
//                     routeGap > 0 &&
//                     routeGap <
//                       closestRouteGap
//                   ) {

//                     closestRouteGap =
//                       routeGap;

//                     closestVehicleAhead =
//                       other;

//                   }

//                 }
//               );

//               let desiredSpeed =
//                 vehicle.speed;

//               let blocked =
//                 false;

//               if (
//                 closestVehicleAhead
//               ) {

//                 const gap =
//                   closestRouteGap;

//                 if (
//                   gap <=
//                   MIN_VEHICLE_GAP
//                 ) {

//                   desiredSpeed =
//                     0;

//                   blocked =
//                     true;

//                 } else if (
//                   gap <
//                   SAFE_DISTANCE
//                 ) {

//                   desiredSpeed =
//                     Math.min(
//                       desiredSpeed,
//                       vehicle.speed *
//                         0.30
//                     );

//                   blocked =
//                     true;

//                 } else if (
//                   gap <
//                   SAFE_DISTANCE *
//                     1.8
//                 ) {

//                   desiredSpeed =
//                     Math.min(
//                       desiredSpeed,
//                       vehicle.speed *
//                         0.65
//                     );

//                 }

//               }

//               let spatialBlocked =
//                 false;

//               let nearestPhysicalDistance =
//                 Infinity;

//               let nearestPhysicalVehicle =
//                 null;

//               currentVehicles.forEach(
//                 other => {

//                   if (
//                     other.id ===
//                     vehicle.id
//                   ) {
//                     return;
//                   }

//                   const otherPosition =
//                     currentPositions.get(
//                       other.id
//                     );

//                   if (
//                     !otherPosition
//                   ) {
//                     return;
//                   }

//                   const physicalDistance =
//                     distanceBetweenPoints(
//                       [
//                         myPosition.lat,
//                         myPosition.lon,
//                       ],
//                       [
//                         otherPosition.lat,
//                         otherPosition.lon,
//                       ]
//                     );

//                   if (
//                     physicalDistance <
//                     nearestPhysicalDistance
//                   ) {

//                     nearestPhysicalDistance =
//                       physicalDistance;

//                     nearestPhysicalVehicle =
//                       other;

//                   }

//                 }
//               );

//               if (
//                 nearestPhysicalVehicle &&
//                 nearestPhysicalDistance <
//                   INTERSECTION_SAFETY_DISTANCE
//               ) {

//                 if (
//                   nearestPhysicalVehicle.routeIndex ===
//                   vehicle.routeIndex
//                 ) {

//                   if (
//                     nearestPhysicalVehicle.distance >
//                     vehicle.distance
//                   ) {

//                     desiredSpeed =
//                       0;

//                     blocked =
//                       true;

//                     spatialBlocked =
//                       true;

//                   }

//                 } else {

//                   desiredSpeed =
//                     Math.min(
//                       desiredSpeed,
//                       vehicle.speed *
//                         0.15
//                     );

//                   blocked =
//                     true;

//                   spatialBlocked =
//                     true;

//                 }

//               }

//               const finalDistance =
//                 Math.max(
//                   0,
//                   route.totalDistance -
//                     DESTINATION_DISTANCE
//                 );

//               const distanceToDestination =
//                 finalDistance -
//                 vehicle.distance;

//               if (
//                 distanceToDestination <
//                 120
//               ) {

//                 desiredSpeed =
//                   Math.min(
//                     desiredSpeed,
//                     vehicle.speed *
//                       0.80
//                   );

//               }

//               if (
//                 distanceToDestination <
//                 70
//               ) {

//                 desiredSpeed =
//                   Math.min(
//                     desiredSpeed,
//                     vehicle.speed *
//                       0.55
//                   );

//               }

//               let currentSpeed =
//                 vehicle.currentSpeed;

//               const acceleration =
//                 desiredSpeed >
//                 currentSpeed
//                   ? 0.22
//                   : 0.65;

//               if (
//                 currentSpeed <
//                 desiredSpeed
//               ) {

//                 currentSpeed =
//                   Math.min(
//                     desiredSpeed,
//                     currentSpeed +
//                       acceleration *
//                         delta
//                   );

//               } else {

//                 currentSpeed =
//                   Math.max(
//                     desiredSpeed,
//                     currentSpeed -
//                       acceleration *
//                         delta
//                   );

//               }

//               if (
//                 blocked ||
//                 spatialBlocked
//               ) {

//                 currentSpeed =
//                   Math.min(
//                     currentSpeed,
//                     2
//                   );

//               }

//               let newDistance =
//                 vehicle.distance +

//                 currentSpeed *

//                 SPEED_MULTIPLIER *

//                 (
//                   delta /
//                   1000
//                 );

//               const sameRoadVehicles =
//                 currentVehicles.filter(
//                   other =>
//                     other.id !==
//                       vehicle.id &&
//                     other.routeIndex ===
//                       vehicle.routeIndex
//                 );

//               for (
//                 const other of
//                 sameRoadVehicles
//               ) {

//                 if (
//                   other.distance >
//                   vehicle.distance
//                 ) {

//                   const maximumAllowed =
//                     other.distance -
//                     MIN_VEHICLE_GAP;

//                   if (
//                     newDistance >
//                     maximumAllowed
//                   ) {

//                     newDistance =
//                       Math.max(
//                         vehicle.distance,
//                         maximumAllowed
//                       );

//                     currentSpeed =
//                       0;

//                   }

//                 }

//               }

//               const predictedPosition =
//                 getPositionOnRoute(
//                   route,
//                   newDistance
//                 );

//               if (
//                 predictedPosition
//               ) {

//                 currentVehicles.forEach(
//                   other => {

//                     if (
//                       other.id ===
//                       vehicle.id
//                     ) {
//                       return;
//                     }

//                     const otherPosition =
//                       currentPositions.get(
//                         other.id
//                       );

//                     if (
//                       !otherPosition
//                     ) {
//                       return;
//                     }

//                     const predictedGap =
//                       distanceBetweenPoints(
//                         [
//                           predictedPosition.lat,
//                           predictedPosition.lon,
//                         ],
//                         [
//                           otherPosition.lat,
//                           otherPosition.lon,
//                         ]
//                       );

//                     if (
//                       predictedGap <
//                       MIN_VEHICLE_GAP
//                     ) {

//                       newDistance =
//                         vehicle.distance;

//                       currentSpeed =
//                         0;

//                     }

//                   }
//                 );

//               }

//               if (
//                 newDistance >=
//                 finalDistance
//               ) {

//                 const finalPosition =
//                   getPositionOnRoute(
//                     route,
//                     finalDistance
//                   );

//                 let destinationBlocked =
//                   false;

//                 if (
//                   finalPosition
//                 ) {

//                   currentVehicles.forEach(
//                     other => {

//                       if (
//                         other.id ===
//                         vehicle.id
//                       ) {
//                         return;
//                       }

//                       const otherPosition =
//                         currentPositions.get(
//                           other.id
//                         );

//                       if (
//                         !otherPosition
//                       ) {
//                         return;
//                       }

//                       const gap =
//                         distanceBetweenPoints(
//                           [
//                             finalPosition.lat,
//                             finalPosition.lon,
//                           ],
//                           [
//                             otherPosition.lat,
//                             otherPosition.lon,
//                           ]
//                         );

//                       if (
//                         gap <
//                         MIN_VEHICLE_GAP
//                       ) {

//                         destinationBlocked =
//                           true;

//                       }

//                     }
//                   );

//                 }

//                 if (
//                   !destinationBlocked
//                 ) {

//                   return {

//                     ...vehicle,

//                     distance:
//                       finalDistance,

//                     currentSpeed:
//                       0,

//                     finished:
//                       true,

//                     stoppedByTraffic:
//                       true,

//                   };

//                 }

//                 newDistance =
//                   Math.min(
//                     newDistance,
//                     finalDistance
//                   );

//                 currentSpeed =
//                   0;

//               }

//               return {

//                 ...vehicle,

//                 distance:
//                   newDistance,

//                 currentSpeed,

//                 stoppedByTraffic:
//                   blocked ||
//                   spatialBlocked,

//               };

//             }
//           );

//         // ===================================================
//         // STEP 3
//         // SECOND SAFETY PASS
//         // ===================================================

//         const finalPositions =
//           new Map();

//         updated.forEach(
//           vehicle => {

//             const position =
//               getVehiclePosition(
//                 vehicle
//               );

//             if (
//               position
//             ) {

//               finalPositions.set(
//                 vehicle.id,
//                 position
//               );

//             }

//           }
//         );

//         const collisionSafeVehicles =
//           updated.map(
//             vehicle => {

//               if (
//                 vehicle.finished
//               ) {
//                 return vehicle;
//               }

//               const myPosition =
//                 finalPositions.get(
//                   vehicle.id
//                 );

//               if (
//                 !myPosition
//               ) {
//                 return vehicle;
//               }

//               let shouldStop =
//                 false;

//               updated.forEach(
//                 other => {

//                   if (
//                     other.id ===
//                     vehicle.id
//                   ) {
//                     return;
//                   }

//                   const otherPosition =
//                     finalPositions.get(
//                       other.id
//                     );

//                   if (
//                     !otherPosition
//                   ) {
//                     return;
//                   }

//                   const gap =
//                     distanceBetweenPoints(
//                       [
//                         myPosition.lat,
//                         myPosition.lon,
//                       ],
//                       [
//                         otherPosition.lat,
//                         otherPosition.lon,
//                       ]
//                     );

//                   if (
//                     gap <
//                     MIN_VEHICLE_GAP
//                   ) {

//                     if (
//                       vehicle.id >
//                       other.id
//                     ) {

//                       shouldStop =
//                         true;

//                     }

//                   }

//                 }
//               );

//               if (
//                 shouldStop
//               ) {

//                 return {

//                   ...vehicle,

//                   currentSpeed:
//                     0,

//                   stoppedByTraffic:
//                     true,

//                 };

//               }

//               return vehicle;

//             }
//           );

//         // ===================================================
//         // SAVE VEHICLES
//         // ===================================================

//         vehiclesRef.current =
//           collisionSafeVehicles;

//         setVehicles(
//           collisionSafeVehicles
//         );

//         // ===================================================
//         // UPDATE REAL POSITIONS
//         // ===================================================

//         const updatedPositions =
//           new Map();

//         collisionSafeVehicles.forEach(
//           vehicle => {

//             const position =
//               getVehiclePosition(
//                 vehicle
//               );

//             if (
//               position
//             ) {

//               updatedPositions.set(
//                 vehicle.id,
//                 position
//               );

//             }

//           }
//         );

//         positionsRef.current =
//           updatedPositions;

//         // ===================================================
//         // UPDATE ROAD COLORS
//         //
//         // This is independent of the movement logic.
//         // ===================================================

//         if (
//           timestamp -
//             lastRoadColorUpdateRef.current >=
//           ROAD_COLOR_UPDATE_INTERVAL
//         ) {

//           lastRoadColorUpdateRef.current =
//             timestamp;

//           const allSegments = [];

//           routeRef.current.forEach(
//             (
//               route,
//               routeIndex
//             ) => {

//               const segments =
//                 getColoredRoadSegments(
//                   route,
//                   routeIndex,
//                   collisionSafeVehicles
//                 );

//               allSegments.push(
//                 ...segments
//               );

//             }
//           );

//           setRoadTrafficSegments(
//             allSegments
//           );

//         }

//         // ===================================================
//         // REAL-TIME TRAFFIC ANALYSIS
//         // ===================================================

//         if (
//           timestamp -
//             lastMetricsUpdateRef.current >=
//           METRICS_UPDATE_INTERVAL
//         ) {

//           lastMetricsUpdateRef.current =
//             timestamp;

//           const metrics =
//             calculateTrafficMetrics(
//               collisionSafeVehicles,
//               updatedPositions
//             );

//           setTrafficMetrics(
//             metrics
//           );

//         }

//         // ===================================================
//         // MESSAGE
//         // ===================================================

//         const metrics =
//           calculateTrafficMetrics(
//             collisionSafeVehicles,
//             updatedPositions
//           );

//         if (
//           metrics.level ===
//           "HEAVY CONGESTION"
//         ) {

//           setMessage(
//             "🔴 Heavy congestion detected near monitored GPS area..."
//           );

//         } else if (
//           metrics.level ===
//           "HIGH"
//         ) {

//           setMessage(
//             "🟠 High traffic detected near monitored area..."
//           );

//         } else if (
//           metrics.level ===
//           "MODERATE"
//         ) {

//           setMessage(
//             "🟡 Moderate traffic detected near monitored area..."
//           );

//         } else {

//           setMessage(
//             "🟢 Traffic flow is currently normal..."
//           );

//         }

//         // ===================================================
//         // COMPLETION
//         // ===================================================

//         const allVehiclesFinished =
//           spawned >=
//             TOTAL_VEHICLES &&

//           collisionSafeVehicles.length ===
//             TOTAL_VEHICLES &&

//           collisionSafeVehicles.every(
//             vehicle =>
//               vehicle.finished
//           );

//         if (
//           allVehiclesFinished
//         ) {

//           setSimulationComplete(
//             true
//           );

//           setMessage(
//             "Traffic simulation completed successfully."
//           );

//           return;

//         }

//         animationRef.current =
//           requestAnimationFrame(
//             animate
//           );

//       };

//     animationRef.current =
//       requestAnimationFrame(
//         animate
//       );

//     return () => {

//       if (
//         spawnTimer
//       ) {

//         clearInterval(
//           spawnTimer
//         );

//       }

//       if (
//         animationRef.current
//       ) {

//         cancelAnimationFrame(
//           animationRef.current
//         );

//       }

//       lastTimeRef.current =
//         null;

//     };

//   }, [
//     loading,
//     routes.length,
//   ]);

//   // =========================================================
//   // COMPLETE TIMER
//   // =========================================================





//   // =========================================================
//   // LOADING
//   // =========================================================

//   if (
//     loading
//   ) {

//     return (

//       <div
//         className="
//           simulation-overlay
//         "
//       >

//         <div
//           className="
//             simulation-modal
//             simulation-loading-modal
//           "
//         >

//           <div
//             className="
//               simulation-loading
//             "
//           >

//             <div
//               className="
//                 simulation-spinner
//               "
//             />

//             <h2>
//               🚦 Preparing Traffic Simulation
//             </h2>

//             <p>
//               {message}
//             </p>

//           </div>

//         </div>

//       </div>

//     );

//   }

//   // =========================================================
//   // MAIN UI
//   // =========================================================

//   return (

//     <div
//       className="
//         simulation-overlay
//       "
//     >

//       <div
//         className="
//           simulation-modal
//         "
//       >

//         {/* HEADER */}

//         <div
//           className="
//             simulation-modal-header
//           "
//         >

//           <div>

//             <h2>
//               🚦 Real-Time Traffic Simulation
//             </h2>

//             <p>
//               26 virtual users are moving
//               through the road network
//             </p>

//           </div>

//           <div
//             className="
//               simulation-counter
//             "
//           >

//             {simulationComplete
//               ? "✓ Complete"
//               : `${currentVehicle} / ${TOTAL_VEHICLES}`}

//           </div>

//         </div>

//         {/* PROGRESS */}

//         <div
//           className="
//             simulation-progress
//           "
//         >

//           <div
//             className="
//               simulation-progress-fill
//             "
//             style={{
//               width:
//                 `${
//                   (
//                     currentVehicle /
//                     TOTAL_VEHICLES
//                   ) *
//                     100
//                 }%`,
//             }}
//           />

//         </div>

//         {/* LIVE TRAFFIC METRICS */}

//         <div
//           style={{
//             display:
//               "grid",

//             gridTemplateColumns:
//               "repeat(5, 1fr)",

//             gap:
//               "10px",

//             padding:
//               "12px 16px",

//             background:
//               "#f8fafc",

//             borderBottom:
//               "1px solid #e2e8f0",
//           }}
//         >

//           <div
//             style={{
//               padding:
//                 "10px",

//               borderRadius:
//                 "10px",

//               background:
//                 getTrafficColor(
//                   trafficMetrics.level
//                 ),

//               color:
//                 "white",

//               textAlign:
//                 "center",
//             }}
//           >

//             <div
//               style={{
//                 fontSize:
//                   "11px",

//                 fontWeight:
//                   "700",

//                 opacity:
//                   0.9,
//               }}
//             >
//               TRAFFIC LEVEL
//             </div>

//             <strong
//               style={{
//                 fontSize:
//                   "14px",
//               }}
//             >
//               {trafficMetrics.level}
//             </strong>

//           </div>

//           <div
//             className="
//               simulation-info-card
//             "
//           >

//             <span>
//               📊
//             </span>

//             <div>

//               <strong>
//                 Congestion Score
//               </strong>

//               <p>
//                 {trafficMetrics.score} / 100
//               </p>

//             </div>

//           </div>

//           <div
//             className="
//               simulation-info-card
//             "
//           >

//             <span>
//               🚗
//             </span>

//             <div>

//               <strong>
//                 In Monitored Area
//               </strong>

//               <p>
//                 {trafficMetrics.vehiclesInArea}
//               </p>

//             </div>

//           </div>

//           <div
//             className="
//               simulation-info-card
//             "
//           >

//             <span>
//               ⚡
//             </span>

//             <div>

//               <strong>
//                 Avg Speed
//               </strong>

//               <p>
//                 {trafficMetrics.averageSpeed} m/s
//               </p>

//             </div>

//           </div>

//           <div
//             className="
//               simulation-info-card
//             "
//           >

//             <span>
//               🛑
//             </span>

//             <div>

//               <strong>
//                 Stopped
//               </strong>

//               <p>
//                 {trafficMetrics.stoppedVehicles}
//               </p>

//             </div>

//           </div>

//         </div>

//         {/* MAP */}

//         <div
//           className="
//             simulation-map-wrapper
//           "
//         >

//           <MapContainer
//             center={[
//               latitude,
//               longitude,
//             ]}
//             zoom={15}
//             className="
//               simulation-map
//             "
//           >

//             <MapResizeHandler />

//             <TileLayer
//               attribution="
//                 &copy;
//                 OpenStreetMap contributors
//               "
//               url="
//                 https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png
//               "
//             />

//             {/* =================================================
//                 BASE ROAD NETWORK
//             ================================================= */}

//             {routes.map(
//               (
//                 roadRoute,
//                 index
//               ) => (

//                 <Polyline
//                   key={
//                     `base-road-${index}`
//                   }

//                   positions={
//                     roadRoute.points.map(
//                       point => [
//                         point.lat,
//                         point.lon,
//                       ]
//                     )
//                   }

//                   pathOptions={{
//                     color:
//                       "#2563eb",

//                     weight:
//                       5,

//                     opacity:
//                       0.25,

//                     lineCap:
//                       "round",

//                     lineJoin:
//                       "round",
//                   }}

//                 />

//               )
//             )}

//             {/* =================================================
//                 DYNAMIC TRAFFIC ROADS
//             =================================================
            
//                 Each segment gets its own color.

//                 BLUE   = normal
//                 YELLOW = beginning congestion
//                 ORANGE = increasing congestion
//                 RED    = heavy congestion
//             ================================================= */}

//             {roadTrafficSegments.map(
//               segment => (

//                 <Polyline
//                   key={
//                     `traffic-${segment.key}`
//                   }

//                   positions={
//                     segment.positions
//                   }

//                   pathOptions={{
//                     color:
//                       segment.color,

//                     weight:
//                       8,

//                     opacity:
//                       segment.color ===
//                       "#2563eb"
//                         ? 0
//                         : 0.95,

//                     lineCap:
//                       "round",

//                     lineJoin:
//                       "round",
//                   }}

//                 />

//               )
//             )}

//             {/* =================================================
//                 ALL VEHICLES
//             ================================================= */}

//             {vehicles.map(
//               vehicle => {

//                 const route =
//                   routeRef.current[
//                     vehicle.routeIndex
//                   ];

//                 if (
//                   !route
//                 ) {
//                   return null;
//                 }

//                 const position =
//                   getPositionOnRoute(
//                     route,
//                     vehicle.distance
//                   );

//                 if (
//                   !position
//                 ) {
//                   return null;
//                 }

//                 return (

//                   <Marker

//                     key={
//                       vehicle.id
//                     }

//                     position={[
//                       position.lat,
//                       position.lon,
//                     ]}

//                     icon={
//                       createVehicleIcon(
//                         vehicle.type,
//                         position.heading
//                       )
//                     }

//                     zIndexOffset={
//                       vehicle.finished
//                         ? 900
//                         : 1000
//                     }

//                   />

//                 );

//               }
//             )}

//           </MapContainer>

//           {/* STATUS */}

//           <div
//             className="
//               simulation-map-status
//             "
//           >

//             <span>

//               {trafficMetrics.level ===
//               "HEAVY CONGESTION"
//                 ? "🔴"
//                 : trafficMetrics.level ===
//                   "HIGH"
//                 ? "🟠"
//                 : trafficMetrics.level ===
//                   "MODERATE"
//                 ? "🟡"
//                 : "🟢"}

//               {" LIVE TRAFFIC ANALYSIS"}

//             </span>

//             <strong>

//               {simulationComplete
//                 ? "Traffic simulation completed"
//                 : message}

//             </strong>

//           </div>

//         </div>

//         {/* BOTTOM CARDS */}

//         <div
//           className="
//             simulation-bottom
//           "
//         >

//           <div
//             className="
//               simulation-info-card
//             "
//           >

//             <span>
//               👥
//             </span>

//             <div>

//               <strong>
//                 Virtual Users
//               </strong>

//               <p>
//                 {vehicles.length} / {TOTAL_VEHICLES} generated
//               </p>

//             </div>

//           </div>

//           <div
//             className="
//               simulation-info-card
//             "
//           >

//             <span>
//               📍
//             </span>

//             <div>

//               <strong>
//                 Monitoring Area
//               </strong>

//               <p>
//                 {trafficMetrics.vehiclesInArea} vehicles within{" "}
//                 {CONGESTION_DISTANCE}m
//               </p>

//             </div>

//           </div>

//           <div
//             className="
//               simulation-info-card
//             "
//           >

//             <span>
//               📡
//             </span>

//             <div>

//               <strong>
//                 Traffic Density
//               </strong>

//               <p>
//                 {trafficMetrics.density} vehicles / 100m
//               </p>

//             </div>

//           </div>

//         </div>

//         {/* AI DETECTION */}

//         <div
//           style={{
//             margin:
//               "0 16px 16px",

//             padding:
//               "14px 16px",

//             borderRadius:
//               "12px",

//             background:
//               "#f8fafc",

//             border:
//               "1px solid #e2e8f0",

//             display:
//               "flex",

//             alignItems:
//               "center",

//             justifyContent:
//               "space-between",

//             gap:
//               "20px",
//           }}
//         >

//           <div>

//             <strong>
//               🤖 AI Traffic Analysis
//             </strong>

//             <p
//               style={{
//                 margin:
//                   "4px 0 0",

//                 color:
//                   "#64748b",

//                 fontSize:
//                   "13px",
//               }}
//             >

//               {simulationComplete
//                 ? "Real-time mobility analysis completed."
//                 : trafficMetrics.level ===
//                   "HEAVY CONGESTION"
//                 ? "AI detected heavy congestion conditions."
//                 : trafficMetrics.level ===
//                   "HIGH"
//                 ? "AI detected high traffic density."
//                 : trafficMetrics.level ===
//                   "MODERATE"
//                 ? "AI detected moderate traffic conditions."
//                 : "AI is monitoring normal traffic flow."}

//             </p>

//           </div>

//           <div
//             style={{
//               minWidth:
//                 "100px",

//               textAlign:
//                 "right",
//             }}
//           >

//             <strong
//               style={{
//                 fontSize:
//                   "20px",

//                 color:
//                   getTrafficColor(
//                     trafficMetrics.level
//                   ),
//               }}
//             >

//               {trafficMetrics.score}

//             </strong>

//             <div
//               style={{
//                 fontSize:
//                   "11px",

//                 color:
//                   "#64748b",
//               }}
//             >
//               CONGESTION SCORE
//             </div>

//           </div>

//         </div>

//         {/* COMPLETE */}

//         {simulationComplete && (

//           <div
//             className="
//               simulation-complete
//             "
//           >

//             <span>
//               ✅
//             </span>

//             <div>

//               <strong>
//                 Simulation Complete
//               </strong>

//               <p>
//                 All 26 virtual vehicles have
//                 completed the traffic simulation.
//                 Real-time congestion analysis has
//                 been calculated from vehicle speed,
//                 density, location and stopped vehicles.
//               </p>

//             </div>

//           </div>

//         )}

//       </div>

//     </div>

//   );

// }

// export default TrafficSimulation;

import { useEffect, useRef, useState } from "react";

import {
  MapContainer,
  TileLayer,
  Polyline,
  Marker,
  useMap,
} from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";
import "./TrafficSimulation.css";

// =========================================================
// CONSTANTS
// =========================================================

const TOTAL_VEHICLES = 26;

const SPAWN_INTERVAL = 700;

// =========================================================
// VEHICLE SAFETY
// =========================================================

const MIN_VEHICLE_GAP = 32;

const SAFE_DISTANCE = 50;

const INTERSECTION_SAFETY_DISTANCE = 38;

const VEHICLE_LENGTH = 12;

// =========================================================
// DESTINATION
// =========================================================

const DESTINATION_DISTANCE = 45;

// =========================================================
// SPEED
// =========================================================

const MIN_SPEED = 25;

const MAX_SPEED = 40;

const SPEED_MULTIPLIER = 2.5;

// =========================================================
// CONGESTION AREA
// =========================================================

const CONGESTION_DISTANCE = 100;

// =========================================================
// CONGESTION ANALYSIS
// =========================================================

const METRICS_UPDATE_INTERVAL = 350;

const MIN_DENSITY_VEHICLES = 3;



// =========================================================
// ROAD COLORING
// =========================================================
//
// IMPORTANT:
//
// This section ONLY controls visualization.
//
// Vehicle movement logic below is NOT changed.
//
// The road stays normal unless there are actual
// vehicles on that specific portion of the road.
//
// Traffic colors:
//
// BLUE   = normal
// YELLOW = vehicles slowing
// ORANGE = several vehicles slowing/stopping
// RED    = heavy local congestion
//
// =========================================================

// How far around a traffic vehicle should the road
// visualization extend.
const TRAFFIC_VISUAL_RADIUS = 65;

// How often road colors are recalculated.
const ROAD_COLOR_UPDATE_INTERVAL = 180;

// Vehicle speed below this means the vehicle is
// considered to be contributing to traffic.
const TRAFFIC_SLOW_SPEED = 18;

// Vehicle speed below this means stopped/heavily blocked.
const TRAFFIC_STOP_SPEED = 2;

// Minimum number of nearby vehicles before we
// consider the local area congestion.
const LOCAL_TRAFFIC_MIN_VEHICLES = 2;

// =========================================================
// VEHICLE TYPES
// =========================================================

const VEHICLE_TYPES = [
  "car",
  "car",
  "car",
  "taxi",
  "car",
  "bus",
  "car",
  "truck",
];

// =========================================================
// MAP RESIZE
// =========================================================

function MapResizeHandler() {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [map]);

  return null;
}

// =========================================================
// VEHICLE ICON
// =========================================================

function createVehicleIcon(type, heading = 0) {
  let width = 22;
  let height = 38;

  let bodyColor = "#2563eb";

  if (type === "taxi") {
    bodyColor = "#f59e0b";
  }

  if (type === "bus") {
    width = 27;
    height = 48;
    bodyColor = "#059669";
  }

  if (type === "truck") {
    width = 26;
    height = 43;
    bodyColor = "#64748b";
  }

  const html = `
    <div
      style="
        position: relative;
        width: ${width}px;
        height: ${height}px;

        transform:
          translate(-50%, -50%)
          rotate(${heading}deg);

        transform-origin: center center;

        transition:
          transform 0.08s linear;
      "
    >

      <div
        style="
          position: absolute;
          width: ${width - 3}px;
          height: ${height - 3}px;
          left: 3px;
          top: 4px;

          border-radius: 8px;

          background:
            rgba(0,0,0,0.28);

          filter: blur(3px);
        "
      ></div>

      <div
        style="
          position: absolute;

          width: 100%;
          height: 100%;

          border-radius: 8px;

          background:
            linear-gradient(
              90deg,
              #111827,
              ${bodyColor},
              #111827
            );

          border:
            1px solid
            rgba(0,0,0,0.6);

          box-shadow:
            inset
            1px 0 2px
            rgba(255,255,255,0.35),

            0 3px 6px
            rgba(0,0,0,0.35);
        "
      >

        <div
          style="
            position: absolute;

            left: 4px;
            right: 4px;

            top: 8px;

            height: 9px;

            border-radius: 4px;

            background:
              linear-gradient(
                135deg,
                #dbeafe,
                #334155
              );

            border:
              1px solid
              rgba(255,255,255,0.4);
          "
        ></div>

        <div
          style="
            position: absolute;

            left: 4px;
            right: 4px;

            top: 20px;

            height: 7px;

            border-radius: 3px;

            background:
              linear-gradient(
                135deg,
                #64748b,
                #0f172a
              );
          "
        ></div>

        <div
          style="
            position: absolute;

            left: 3px;
            top: 3px;

            width: 4px;
            height: 3px;

            border-radius: 2px;

            background:
              #fff7c2;

            box-shadow:
              0 0 5px
              #fff7c2;
          "
        ></div>

        <div
          style="
            position: absolute;

            right: 3px;
            top: 3px;

            width: 4px;
            height: 3px;

            border-radius: 2px;

            background:
              #fff7c2;

            box-shadow:
              0 0 5px
              #fff7c2;
          "
        ></div>

        <div
          style="
            position: absolute;

            left: 3px;
            bottom: 3px;

            width: 4px;
            height: 3px;

            border-radius: 2px;

            background:
              #ef4444;
          "
        ></div>

        <div
          style="
            position: absolute;

            right: 3px;
            bottom: 3px;

            width: 4px;
            height: 3px;

            border-radius: 2px;

            background:
              #ef4444;
          "
        ></div>

        ${
          type === "taxi"
            ? `
              <div
                style="
                  position: absolute;

                  top: -5px;
                  left: 50%;

                  transform:
                    translateX(-50%);

                  background:
                    #fef08a;

                  color:
                    #111827;

                  font-size:
                    5px;

                  font-weight:
                    800;

                  padding:
                    2px 3px;

                  border-radius:
                    2px;

                  white-space:
                    nowrap;
                "
              >
                TAXI
              </div>
            `
            : ""
        }

      </div>

    </div>
  `;

  return L.divIcon({
    html,

    className:
      "traffic-vehicle-icon",

    iconSize: [
      width,
      height,
    ],

    iconAnchor: [
      width / 2,
      height / 2,
    ],
  });
}

// =========================================================
// HAVERSINE DISTANCE
// =========================================================

function distanceBetweenPoints(
  point1,
  point2
) {
  const R = 6371000;

  const lat1 =
    point1[0] *
    Math.PI /
    180;

  const lat2 =
    point2[0] *
    Math.PI /
    180;

  const dLat =
    (point2[0] - point1[0]) *
    Math.PI /
    180;

  const dLon =
    (point2[1] - point1[1]) *
    Math.PI /
    180;

  const a =
    Math.sin(dLat / 2) *
      Math.sin(dLat / 2) +

    Math.cos(lat1) *
      Math.cos(lat2) *

    Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c =
    2 *
    Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );

  return R * c;
}

// =========================================================
// PREPARE ROUTE
// =========================================================

function prepareRoute(
  coordinates
) {
  const points = [];

  let totalDistance = 0;

  for (
    let i = 0;
    i < coordinates.length;
    i++
  ) {
    if (i > 0) {
      totalDistance +=
        distanceBetweenPoints(
          coordinates[i - 1],
          coordinates[i]
        );
    }

    points.push({
      lat:
        coordinates[i][0],

      lon:
        coordinates[i][1],

      distance:
        totalDistance,
    });
  }

  return {
    points,
    totalDistance,
  };
}

// =========================================================
// GET POSITION ON ROUTE
// =========================================================

function getPositionOnRoute(
  route,
  distance
) {
  if (
    !route ||
    !route.points ||
    route.points.length < 2
  ) {
    return null;
  }

  const points =
    route.points;

  const maxDistance =
    route.totalDistance;

  const targetDistance =
    Math.max(
      0,
      Math.min(
        distance,
        maxDistance
      )
    );

  let index = 0;

  for (
    let i = 0;
    i < points.length - 1;
    i++
  ) {
    if (
      targetDistance >=
        points[i].distance &&
      targetDistance <=
        points[i + 1].distance
    ) {
      index = i;
      break;
    }
  }

  const current =
    points[index];

  const next =
    points[
      Math.min(
        index + 1,
        points.length - 1
      )
    ];

  const segmentDistance =
    next.distance -
    current.distance;

  let fraction = 0;

  if (
    segmentDistance > 0
  ) {
    fraction =
      (
        targetDistance -
        current.distance
      ) /
      segmentDistance;
  }

  const lat =
    current.lat +
    (
      next.lat -
      current.lat
    ) *
      fraction;

  const lon =
    current.lon +
    (
      next.lon -
      current.lon
    ) *
      fraction;

  const heading =
    Math.atan2(
      next.lon -
        current.lon,

      next.lat -
        current.lat
    ) *
    180 /
    Math.PI;

  return {
    lat,
    lon,
    heading,
  };
}

// =========================================================
// GET TARGET ROAD TRAFFIC
// =========================================================

function getTargetRoadTraffic(
  routes,
  currentVehicles,
  currentPositions,
  latitude,
  longitude
) {
  let busiestRouteIndex =
    null;

  let busiestCount = 0;

  routes.forEach(
    (_, routeIndex) => {

      const count =
        currentVehicles.filter(
          vehicle => {

            if (
              vehicle.routeIndex !==
              routeIndex
            ) {
              return false;
            }

            const position =
              currentPositions.get(
                vehicle.id
              );

            if (!position) {
              return false;
            }

            return (
              distanceBetweenPoints(
                [
                  position.lat,
                  position.lon,
                ],
                [
                  latitude,
                  longitude,
                ]
              ) <=
              CONGESTION_DISTANCE
            );
          }
        ).length;

      if (
        count >
        busiestCount
      ) {
        busiestCount =
          count;

        busiestRouteIndex =
          routeIndex;
      }
    }
  );

  const localVehicles =
    currentVehicles.filter(
      vehicle => {

        if (
          vehicle.routeIndex !==
          busiestRouteIndex
        ) {
          return false;
        }

        const position =
          currentPositions.get(
            vehicle.id
          );

        if (!position) {
          return false;
        }

        return (
          distanceBetweenPoints(
            [
              position.lat,
              position.lon,
            ],
            [
              latitude,
              longitude,
            ]
          ) <=
          CONGESTION_DISTANCE
        );
      }
    );

  const stoppedVehicleCount =
    localVehicles.filter(
      vehicle =>
        vehicle.currentSpeed <= 2
    ).length;

  const movingLocalVehicles =
    localVehicles.filter(
      vehicle =>
        !vehicle.finished &&
        vehicle.currentSpeed > 2
    );

  const averageLocalSpeed =
    movingLocalVehicles.length >
    0
      ? movingLocalVehicles.reduce(
          (
            sum,
            vehicle
          ) =>
            sum +
            Math.max(
              0,
              vehicle.currentSpeed
            ),
          0
        ) /
        movingLocalVehicles.length
      : 0;

  return {
    routeIndex:
      busiestRouteIndex,

    vehicleCount:
      busiestCount,

    stoppedVehicleCount,

    averageSpeed:
      averageLocalSpeed,
  };
}

// =========================================================
// LOCAL ROAD TRAFFIC COLOR
// =========================================================
//
// IMPORTANT:
//
// This function ONLY looks at vehicles that are
// actually inside the local road section.
//
// It does NOT color an entire route.
//

function getRoadTrafficColor(
  vehicleCount,
  stoppedVehicleCount,
  averageSpeed
) {
  // No actual traffic in this road section.
  if (
    vehicleCount === 0
  ) {
    return null;
  }

  // Heavy local congestion.
  if (
    stoppedVehicleCount >= 4 ||
    (
      vehicleCount >= 5 &&
      averageSpeed < 12
    )
  ) {
    return "#dc2626";
  }

  // Growing local congestion.
  if (
    stoppedVehicleCount >= 3 ||
    (
      vehicleCount >= 4 &&
      averageSpeed < 18
    )
  ) {
    return "#f97316";
  }

  // Beginning congestion.
  if (
    stoppedVehicleCount >= 1 ||
    averageSpeed < 23
  ) {
    return "#facc15";
  }

  // Vehicles are present but traffic is normal.
  return "#2563eb";
}

// =========================================================
// GET EXACT ROUTE POSITIONS BETWEEN DISTANCES
// =========================================================

function getRoutePositionsBetween(
  route,
  startDistance,
  endDistance
) {
  if (
    !route ||
    !route.points ||
    route.points.length < 2
  ) {
    return [];
  }

  const positions = [];

  const start =
    Math.max(
      0,
      startDistance
    );

  const end =
    Math.min(
      route.totalDistance,
      endDistance
    );

  // Exact start.
  const startPosition =
    getPositionOnRoute(
      route,
      start
    );

  if (
    startPosition
  ) {
    positions.push([
      startPosition.lat,
      startPosition.lon,
    ]);
  }

  // Existing route points.
  route.points.forEach(
    point => {

      if (
        point.distance > start &&
        point.distance < end
      ) {
        positions.push([
          point.lat,
          point.lon,
        ]);
      }

    }
  );

  // Exact end.
  const endPosition =
    getPositionOnRoute(
      route,
      end
    );

  if (
    endPosition
  ) {
    positions.push([
      endPosition.lat,
      endPosition.lon,
    ]);
  }

  return positions;
}

// =========================================================
// CREATE LOCAL TRAFFIC ROAD ZONES
// =========================================================
//
// THIS IS THE IMPORTANT FIX.
//
// Instead of coloring every segment of a route,
// we:
//
// 1. Find vehicles that are actually slowing/stopping.
// 2. Create a small visual area around those vehicles.
// 3. Merge nearby traffic areas.
// 4. Color ONLY those areas.
//
// So:
//
//          BLUE BLUE BLUE
//                🚗🚗🚗
//             YELLOW/RED
//          BLUE BLUE BLUE
//
// Roads with no cars remain BLUE.
//

function getTrafficRoadZones(
  route,
  routeIndex,
  currentVehicles
) {
  if (
    !route ||
    route.totalDistance <= 0
  ) {
    return [];
  }

  // -------------------------------------------------------
  // ONLY VEHICLES THAT ACTUALLY CONTRIBUTE TO TRAFFIC
  // -------------------------------------------------------

  const trafficVehicles =
    currentVehicles.filter(
      vehicle => {

        if (
          vehicle.routeIndex !==
          routeIndex
        ) {
          return false;
        }

        // Finished vehicles must NOT color the road.
        if (
          vehicle.finished
        ) {
          return false;
        }

        // Vehicle is actually slowing/stopping.
        return (
          vehicle.currentSpeed <=
            TRAFFIC_SLOW_SPEED ||

          vehicle.stoppedByTraffic
        );

      }
    );

  // No local traffic => absolutely no colored overlay.
  if (
    trafficVehicles.length ===
    0
  ) {
    return [];
  }

  // -------------------------------------------------------
  // CREATE SMALL TRAFFIC AREAS
  // -------------------------------------------------------

  const rawZones =
    trafficVehicles.map(
      vehicle => {

        const radius =
          vehicle.currentSpeed <=
          TRAFFIC_STOP_SPEED
            ? TRAFFIC_VISUAL_RADIUS
            : TRAFFIC_VISUAL_RADIUS * 0.65;

        return {
          start:
            Math.max(
              0,
              vehicle.distance -
                radius
            ),

          end:
            Math.min(
              route.totalDistance,
              vehicle.distance +
                radius
            ),
        };

      }
    );

  // -------------------------------------------------------
  // SORT BY ROAD DISTANCE
  // -------------------------------------------------------

  rawZones.sort(
    (a, b) =>
      a.start -
      b.start
  );

  // -------------------------------------------------------
  // MERGE OVERLAPPING TRAFFIC AREAS
  // -------------------------------------------------------
  //
  // If cars are close:
  //
  // 🚗   🚗   🚗
  //
  // their individual zones become one continuous
  // colored traffic area.
  //
  // If cars are far apart:
  //
  // 🚗                         🚗
  //
  // they remain separate.
  //

  const mergedZones = [];

  rawZones.forEach(
    zone => {

      const last =
        mergedZones[
          mergedZones.length - 1
        ];

      if (
        !last
      ) {

        mergedZones.push({
          start:
            zone.start,

          end:
            zone.end,
        });

        return;
      }

      // Small gap between zones:
      // merge them because traffic is building.
      if (
        zone.start <=
        last.end + 35
      ) {

        last.end =
          Math.max(
            last.end,
            zone.end
          );

      } else {

        mergedZones.push({
          start:
            zone.start,

          end:
            zone.end,
        });

      }

    }
  );

  // -------------------------------------------------------
  // BUILD COLORED ZONES
  // -------------------------------------------------------

  return mergedZones
    .map(
      (
        zone,
        zoneIndex
      ) => {

        const localVehicles =
          currentVehicles.filter(
            vehicle => {

              if (
                vehicle.routeIndex !==
                routeIndex
              ) {
                return false;
              }

              if (
                vehicle.finished
              ) {
                return false;
              }

              return (
                vehicle.distance >=
                  zone.start -

                    TRAFFIC_VISUAL_RADIUS &&

                vehicle.distance <=
                  zone.end +

                    TRAFFIC_VISUAL_RADIUS
              );

            }
          );

        // If no real vehicles are inside this zone,
        // do not render it.
        if (
          localVehicles.length ===
          0
        ) {
          return null;
        }

        const stoppedVehicles =
          localVehicles.filter(
            vehicle =>
              vehicle.currentSpeed <=
              TRAFFIC_STOP_SPEED
          );

        const movingVehicles =
          localVehicles.filter(
            vehicle =>
              vehicle.currentSpeed >
                TRAFFIC_STOP_SPEED &&
              !vehicle.finished
          );

        const averageSpeed =
          movingVehicles.length >
          0
            ? movingVehicles.reduce(
                (
                  total,
                  vehicle
                ) =>
                  total +
                  vehicle.currentSpeed,
                0
              ) /
              movingVehicles.length
            : 0;

        // ---------------------------------------------------
        // COLOR BASED ON THIS LOCAL ZONE ONLY
        // ---------------------------------------------------

        const color =
          getRoadTrafficColor(
            localVehicles.length,
            stoppedVehicles.length,
            averageSpeed
          );

        if (
          !color
        ) {
          return null;
        }

        const positions =
          getRoutePositionsBetween(
            route,
            zone.start,
            zone.end
          );

        if (
          positions.length <
          2
        ) {
          return null;
        }

        return {
          key:
            `${routeIndex}-traffic-zone-${zoneIndex}`,

          positions,

          color,

          vehicleCount:
            localVehicles.length,

          stoppedVehicleCount:
            stoppedVehicles.length,

          averageSpeed,

          start:
            zone.start,

          end:
            zone.end,
        };

      }
    )
    .filter(
      Boolean
    );
}

// =========================================================
// MAIN COMPONENT
// =========================================================

function TrafficSimulation({
  latitude,
  longitude,
  onComplete,
}) {

  // =======================================================
  // STATE
  // =======================================================

  const [
    routes,
    setRoutes,
  ] = useState([]);

  const [
    vehicles,
    setVehicles,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    simulationComplete,
    setSimulationComplete,
  ] = useState(false);

  const [showPopup, setShowPopup] =
  useState(true);

  const [
    message,
    setMessage,
  ] = useState(
    "Preparing traffic simulation..."
  );

  const [
    currentVehicle,
    setCurrentVehicle,
  ] = useState(0);

  const [
    trafficMetrics,
    setTrafficMetrics,
  ] = useState({
    level: "LOW",
    score: 0,
    averageSpeed: 0,
    vehiclesInArea: 0,
    stoppedVehicles: 0,
    density: 0,
    totalVehicles: 0,
  });

  // =======================================================
  // ROAD COLOR STATE
  // =======================================================

  const [
    roadTrafficSegments,
    setRoadTrafficSegments,
  ] = useState([]);

  // =======================================================
  // REFS
  // =======================================================

  const routeRef =
    useRef([]);

  const vehiclesRef =
    useRef([]);

  const animationRef =
    useRef(null);

    

  const lastTimeRef =
    useRef(null);





  const positionsRef =
    useRef(
      new Map()
    );

  const lastMetricsUpdateRef =
    useRef(0);

  const lastRoadColorUpdateRef =
    useRef(0);

  // =======================================================
  // CREATE REAL ROAD ROUTES
  // =======================================================

  useEffect(() => {

    if (
      latitude == null ||
      longitude == null
    ) {
      return;
    }

    let cancelled =
      false;

    const createRoutes =
      async () => {

        try {

          setLoading(
            true
          );

          setMessage(
            "Finding nearby roads..."
          );

          const destination = [
            latitude,
            longitude,
          ];

          const origins = [

            [
              latitude + 0.008,
              longitude,
            ],

            [
              latitude - 0.008,
              longitude,
            ],

            [
              latitude,
              longitude + 0.008,
            ],

            [
              latitude,
              longitude - 0.008,
            ],

            [
              latitude + 0.006,
              longitude + 0.005,
            ],

            [
              latitude - 0.006,
              longitude - 0.005,
            ],

          ];

          const routePromises =
            origins.map(
              async (
                [
                  originLat,
                  originLon,
                ]
              ) => {

                try {

                  const url =
                    `https://router.project-osrm.org/route/v1/driving/` +
                    `${originLon},${originLat};` +
                    `${destination[1]},${destination[0]}` +
                    `?overview=full&geometries=geojson`;

                  const response =
                    await fetch(
                      url
                    );

                  if (
                    !response.ok
                  ) {
                    return null;
                  }

                  const data =
                    await response.json();

                  if (
                    !data.routes ||
                    data.routes.length ===
                      0
                  ) {
                    return null;
                  }

                  const coordinates =
                    data.routes[0]
                      .geometry
                      .coordinates
                      .map(
                        ([
                          lon,
                          lat,
                        ]) => [
                          lat,
                          lon,
                        ]
                      );

                  if (
                    coordinates.length <
                    2
                  ) {
                    return null;
                  }

                  return prepareRoute(
                    coordinates
                  );

                } catch {

                  return null;

                }

              }
            );

          const generatedRoutes =
            await Promise.all(
              routePromises
            );

          const validRoutes =
            generatedRoutes.filter(
              route =>
                route &&
                route.points.length >=
                  2
            );

          if (
            cancelled
          ) {
            return;
          }

          if (
            validRoutes.length ===
            0
          ) {
            throw new Error(
              "No road routes found"
            );
          }

          routeRef.current =
            validRoutes;

          setRoutes(
            validRoutes
          );

          setLoading(
            false
          );

          setMessage(
            "Road network ready. Vehicles entering traffic..."
          );

        } catch (error) {

          console.error(
            "Traffic simulation route error:",
            error
          );

          if (
            !cancelled
          ) {

            setMessage(
              "Unable to find nearby roads."
            );

          }

        }

      };

    createRoutes();

    return () => {
      cancelled = true;
    };

  }, [
    latitude,
    longitude,
  ]);

  // =========================================================
  // CREATE VEHICLE
  // =========================================================

  const createVehicle = (
    id,
    routeIndex
  ) => {

    const type =
      VEHICLE_TYPES[
        (id - 1) %
          VEHICLE_TYPES.length
      ];

    return {

      id,

      type,

      routeIndex,

      distance: 0,

      speed:
        MIN_SPEED +
        Math.random() *
          (
            MAX_SPEED -
            MIN_SPEED
          ),

      currentSpeed: 0,

      finished: false,

      stoppedByTraffic: false,

    };

  };

  // =========================================================
  // GET VEHICLE POSITION
  // =========================================================

  const getVehiclePosition =
    vehicle => {

      const route =
        routeRef.current[
          vehicle.routeIndex
        ];

      if (
        !route
      ) {
        return null;
      }

      return getPositionOnRoute(
        route,
        vehicle.distance
      );

    };

  // =========================================================
  // REAL-TIME CONGESTION ANALYSIS
  // =========================================================

  const calculateTrafficMetrics =
    (
      currentVehicles,
      currentPositions
    ) => {

      if (
        currentVehicles.length ===
        0
      ) {

        return {
          level: "LOW",
          score: 0,
          averageSpeed: 0,
          vehiclesInArea: 0,
          stoppedVehicles: 0,
          density: 0,
          totalVehicles: 0,
        };

      }

      const vehiclesInArea =
        currentVehicles.filter(
          vehicle => {

            const position =
              currentPositions.get(
                vehicle.id
              );

            if (
              !position
            ) {
              return false;
            }

            const distance =
              distanceBetweenPoints(
                [
                  position.lat,
                  position.lon,
                ],
                [
                  latitude,
                  longitude,
                ]
              );

            return (
              distance <=
              CONGESTION_DISTANCE
            );

          }
        );

      const stoppedVehicles =
        currentVehicles.filter(
          vehicle => {

            return (
              vehicle.finished ||
              vehicle.stoppedByTraffic ||
              vehicle.currentSpeed <=
                2
            );

          }
        );

      const movingVehicles =
        currentVehicles.filter(
          vehicle =>
            !vehicle.finished
        );

      let averageSpeed =
        0;

      if (
        movingVehicles.length >
        0
      ) {

        const speedSum =
          movingVehicles.reduce(
            (
              total,
              vehicle
            ) => {

              return (
                total +
                Math.max(
                  0,
                  vehicle.currentSpeed
                )
              );

            },
            0
          );

        averageSpeed =
          speedSum /
          movingVehicles.length;

      }

      const density =
        vehiclesInArea.length /
        (
          CONGESTION_DISTANCE /
          100
        );

      const vehicleCountScore =
        Math.min(
          100,
          (
            vehiclesInArea.length /
            10
          ) *
            100
        );

      let speedScore =
        0;

      if (
        movingVehicles.length >
        0
      ) {

        const normalizedSpeed =
          Math.min(
            1,
            Math.max(
              0,
              averageSpeed /
                MAX_SPEED
            )
          );

        speedScore =
          (
            1 -
            normalizedSpeed
          ) *
          100;

      }

      const stoppedScore =
        currentVehicles.length >
        0
          ? (
              stoppedVehicles.length /
              currentVehicles.length
            ) *
            100
          : 0;

      const densityScore =
        Math.min(
          100,
          (
            vehiclesInArea.length /
            12
          ) *
            100
        );

      const score =
        (
          vehicleCountScore *
          0.25
        ) +

        (
          speedScore *
          0.25
        ) +

        (
          stoppedScore *
          0.35
        ) +

        (
          densityScore *
          0.15
        );

      let level =
        "LOW";

      if (
        score >=
        75
      ) {

        level =
          "HEAVY CONGESTION";

      } else if (
        score >=
        55
      ) {

        level =
          "HIGH";

      } else if (
        score >=
        30
      ) {

        level =
          "MODERATE";

      } else {

        level =
          "LOW";

      }

      return {

        level,

        score:
          Math.round(
            score
          ),

        averageSpeed:
          Math.round(
            averageSpeed *
              10
          ) / 10,

        vehiclesInArea:
          vehiclesInArea.length,

        stoppedVehicles:
          stoppedVehicles.length,

        density:
          Math.round(
            density *
              10
          ) / 10,

        totalVehicles:
          currentVehicles.length,

      };

    };

  // =========================================================
  // GET TRAFFIC LEVEL COLOR
  // =========================================================

  const getTrafficColor =
    level => {

      if (
        level ===
        "HEAVY CONGESTION"
      ) {
        return "#dc2626";
      }

      if (
        level ===
        "HIGH"
      ) {
        return "#ea580c";
      }

      if (
        level ===
        "MODERATE"
      ) {
        return "#ca8a04";
      }

      return "#16a34a";

    };

  // =========================================================
  // SIMULATION
  // =========================================================

  useEffect(() => {

    if (
      loading ||
      routes.length ===
        0
    ) {
      return;
    }

    vehiclesRef.current =
      [];

    positionsRef.current =
      new Map();

    setVehicles(
      []
    );

    setRoadTrafficSegments(
      []
    );

    setCurrentVehicle(
      0
    );

    setSimulationComplete(
      false
    );

    lastTimeRef.current =
      null;

    lastMetricsUpdateRef.current =
      0;

    lastRoadColorUpdateRef.current =
      0;

    setTrafficMetrics({
      level: "LOW",
      score: 0,
      averageSpeed: 0,
      vehiclesInArea: 0,
      stoppedVehicles: 0,
      density: 0,
      totalVehicles: 0,
    });

    let spawned =
      0;

    let spawnTimer =
      null;

    const chooseRoute =
      () => {

        const routeCount =
          routeRef.current.length;

        if (
          routeCount ===
          0
        ) {
          return 0;
        }

        return (
          spawned %
          routeCount
        );

      };

    const spawnVehicle =
      () => {

        if (
          spawned >=
          TOTAL_VEHICLES
        ) {
          return;
        }

        spawned++;

        const routeIndex =
          chooseRoute();

        const vehicle =
          createVehicle(
            spawned,
            routeIndex
          );

        const vehiclesOnSameRoute =
          vehiclesRef.current.filter(
            other =>
              other.routeIndex ===
              routeIndex
          );

        if (
          vehiclesOnSameRoute.length >
          0
        ) {

          const closestToStart =
            Math.min(
              ...vehiclesOnSameRoute.map(
                other =>
                  other.distance
              )
            );

          vehicle.distance =
            Math.max(
              0,
              closestToStart -
                MIN_VEHICLE_GAP -
                10
            );

        }

        vehiclesRef.current = [
          ...vehiclesRef.current,
          vehicle,
        ];

        setVehicles([
          ...vehiclesRef.current,
        ]);

        setCurrentVehicle(
          spawned
        );

        setMessage(
          `Vehicle ${spawned} entering road ${routeIndex + 1}...`
        );

        if (
          spawned >=
          TOTAL_VEHICLES
        ) {

          clearInterval(
            spawnTimer
          );

          setMessage(
            "All 26 vehicles have entered the road network."
          );

        }

      };

    spawnVehicle();

    spawnTimer =
      setInterval(
        spawnVehicle,
        SPAWN_INTERVAL
      );

    const animate =
      timestamp => {

        if (
          !lastTimeRef.current
        ) {

          lastTimeRef.current =
            timestamp;

        }

        const delta =
          Math.min(
            timestamp -
              lastTimeRef.current,
            100
          );

        lastTimeRef.current =
          timestamp;

        const currentVehicles =
          [
            ...vehiclesRef.current,
          ];

        // ===================================================
        // STEP 1
        // CURRENT REAL POSITIONS
        // ===================================================

        const currentPositions =
          new Map();

        currentVehicles.forEach(
          vehicle => {

            const position =
              getVehiclePosition(
                vehicle
              );

            if (
              position
            ) {

              currentPositions.set(
                vehicle.id,
                position
              );

            }

          }
        );

        positionsRef.current =
          currentPositions;

        // ===================================================
        // STEP 2
        // UPDATE VEHICLES
        // ===================================================

        const updated =
          currentVehicles.map(
            vehicle => {

              if (
                vehicle.finished
              ) {

                return {
                  ...vehicle,

                  currentSpeed:
                    0,

                  stoppedByTraffic:
                    true,
                };

              }

              const route =
                routeRef.current[
                  vehicle.routeIndex
                ];

              if (
                !route
              ) {
                return vehicle;
              }

              const myPosition =
                currentPositions.get(
                  vehicle.id
                );

              if (
                !myPosition
              ) {
                return vehicle;
              }

              let closestVehicleAhead =
                null;

              let closestRouteGap =
                Infinity;

              currentVehicles.forEach(
                other => {

                  if (
                    other.id ===
                    vehicle.id
                  ) {
                    return;
                  }

                  if (
                    other.routeIndex !==
                    vehicle.routeIndex
                  ) {
                    return;
                  }

                  const routeGap =
                    other.distance -
                    vehicle.distance;

                  if (
                    routeGap > 0 &&
                    routeGap <
                      closestRouteGap
                  ) {

                    closestRouteGap =
                      routeGap;

                    closestVehicleAhead =
                      other;

                  }

                }
              );

              let desiredSpeed =
                vehicle.speed;

              let blocked =
                false;

              if (
                closestVehicleAhead
              ) {

                const gap =
                  closestRouteGap;

                if (
                  gap <=
                  MIN_VEHICLE_GAP
                ) {

                  desiredSpeed =
                    0;

                  blocked =
                    true;

                } else if (
                  gap <
                  SAFE_DISTANCE
                ) {

                  desiredSpeed =
                    Math.min(
                      desiredSpeed,
                      vehicle.speed *
                        0.30
                    );

                  blocked =
                    true;

                } else if (
                  gap <
                  SAFE_DISTANCE *
                    1.8
                ) {

                  desiredSpeed =
                    Math.min(
                      desiredSpeed,
                      vehicle.speed *
                        0.65
                    );

                }

              }

              let spatialBlocked =
                false;

              let nearestPhysicalDistance =
                Infinity;

              let nearestPhysicalVehicle =
                null;

              currentVehicles.forEach(
                other => {

                  if (
                    other.id ===
                    vehicle.id
                  ) {
                    return;
                  }

                  const otherPosition =
                    currentPositions.get(
                      other.id
                    );

                  if (
                    !otherPosition
                  ) {
                    return;
                  }

                  const physicalDistance =
                    distanceBetweenPoints(
                      [
                        myPosition.lat,
                        myPosition.lon,
                      ],
                      [
                        otherPosition.lat,
                        otherPosition.lon,
                      ]
                    );

                  if (
                    physicalDistance <
                    nearestPhysicalDistance
                  ) {

                    nearestPhysicalDistance =
                      physicalDistance;

                    nearestPhysicalVehicle =
                      other;

                  }

                }
              );

              if (
                nearestPhysicalVehicle &&
                nearestPhysicalDistance <
                  INTERSECTION_SAFETY_DISTANCE
              ) {

                if (
                  nearestPhysicalVehicle.routeIndex ===
                  vehicle.routeIndex
                ) {

                  if (
                    nearestPhysicalVehicle.distance >
                    vehicle.distance
                  ) {

                    desiredSpeed =
                      0;

                    blocked =
                      true;

                    spatialBlocked =
                      true;

                  }

                } else {

                  desiredSpeed =
                    Math.min(
                      desiredSpeed,
                      vehicle.speed *
                        0.15
                    );

                  blocked =
                    true;

                  spatialBlocked =
                    true;

                }

              }

              const finalDistance =
                Math.max(
                  0,
                  route.totalDistance -
                    DESTINATION_DISTANCE
                );

              const distanceToDestination =
                finalDistance -
                vehicle.distance;

              if (
                distanceToDestination <
                120
              ) {

                desiredSpeed =
                  Math.min(
                    desiredSpeed,
                    vehicle.speed *
                      0.80
                  );

              }

              if (
                distanceToDestination <
                70
              ) {

                desiredSpeed =
                  Math.min(
                    desiredSpeed,
                    vehicle.speed *
                      0.55
                  );

              }

              let currentSpeed =
                vehicle.currentSpeed;

              const acceleration =
                desiredSpeed >
                currentSpeed
                  ? 0.22
                  : 0.65;

              if (
                currentSpeed <
                desiredSpeed
              ) {

                currentSpeed =
                  Math.min(
                    desiredSpeed,
                    currentSpeed +
                      acceleration *
                        delta
                  );

              } else {

                currentSpeed =
                  Math.max(
                    desiredSpeed,
                    currentSpeed -
                      acceleration *
                        delta
                  );

              }

              if (
                blocked ||
                spatialBlocked
              ) {

                currentSpeed =
                  Math.min(
                    currentSpeed,
                    2
                  );

              }

              let newDistance =
                vehicle.distance +

                currentSpeed *

                SPEED_MULTIPLIER *

                (
                  delta /
                  1000
                );

              const sameRoadVehicles =
                currentVehicles.filter(
                  other =>
                    other.id !==
                      vehicle.id &&
                    other.routeIndex ===
                      vehicle.routeIndex
                );

              for (
                const other of
                sameRoadVehicles
              ) {

                if (
                  other.distance >
                  vehicle.distance
                ) {

                  const maximumAllowed =
                    other.distance -
                    MIN_VEHICLE_GAP;

                  if (
                    newDistance >
                    maximumAllowed
                  ) {

                    newDistance =
                      Math.max(
                        vehicle.distance,
                        maximumAllowed
                      );

                    currentSpeed =
                      0;

                  }

                }

              }

              const predictedPosition =
                getPositionOnRoute(
                  route,
                  newDistance
                );

              if (
                predictedPosition
              ) {

                currentVehicles.forEach(
                  other => {

                    if (
                      other.id ===
                      vehicle.id
                    ) {
                      return;
                    }

                    const otherPosition =
                      currentPositions.get(
                        other.id
                      );

                    if (
                      !otherPosition
                    ) {
                      return;
                    }

                    const predictedGap =
                      distanceBetweenPoints(
                        [
                          predictedPosition.lat,
                          predictedPosition.lon,
                        ],
                        [
                          otherPosition.lat,
                          otherPosition.lon,
                        ]
                      );

                    if (
                      predictedGap <
                      MIN_VEHICLE_GAP
                    ) {

                      newDistance =
                        vehicle.distance;

                      currentSpeed =
                        0;

                    }

                  }
                );

              }

             
              if (newDistance >= finalDistance) {
                return {
                  ...vehicle,
                  distance: finalDistance,
                  currentSpeed: 0,
                  finished: true,
                  stoppedByTraffic: false,
                };
              }

              return {

                ...vehicle,

                distance:
                  newDistance,

                currentSpeed,

                stoppedByTraffic:
                  blocked ||
                  spatialBlocked,

              };

            }
          );

        // ===================================================
        // STEP 3
        // SECOND SAFETY PASS
        // ===================================================

        const finalPositions =
          new Map();

        updated.forEach(
          vehicle => {

            const position =
              getVehiclePosition(
                vehicle
              );

            if (
              position
            ) {

              finalPositions.set(
                vehicle.id,
                position
              );

            }

          }
        );

        const collisionSafeVehicles =
          updated.map(
            vehicle => {

              if (
                vehicle.finished
              ) {
                return vehicle;
              }

              const myPosition =
                finalPositions.get(
                  vehicle.id
                );

              if (
                !myPosition
              ) {
                return vehicle;
              }

              let shouldStop =
                false;

              updated.forEach(
                other => {

                  if (
                    other.id ===
                    vehicle.id
                  ) {
                    return;
                  }

                  const otherPosition =
                    finalPositions.get(
                      other.id
                    );

                  if (
                    !otherPosition
                  ) {
                    return;
                  }

                  const gap =
                    distanceBetweenPoints(
                      [
                        myPosition.lat,
                        myPosition.lon,
                      ],
                      [
                        otherPosition.lat,
                        otherPosition.lon,
                      ]
                    );

                  if (
                    gap <
                    MIN_VEHICLE_GAP
                  ) {

                    if (
                      vehicle.id >
                      other.id
                    ) {

                      shouldStop =
                        true;

                    }

                  }

                }
              );

              if (
                shouldStop
              ) {

                return {

                  ...vehicle,

                  currentSpeed:
                    0,

                  stoppedByTraffic:
                    true,

                };

              }

              return vehicle;

            }
          );

        // ===================================================
        // SAVE VEHICLES
        // ===================================================

        vehiclesRef.current =
          collisionSafeVehicles;

        setVehicles(
          collisionSafeVehicles
        );

        // ===================================================
        // UPDATE REAL POSITIONS
        // ===================================================

        const updatedPositions =
          new Map();

        collisionSafeVehicles.forEach(
          vehicle => {

            const position =
              getVehiclePosition(
                vehicle
              );

            if (
              position
            ) {

              updatedPositions.set(
                vehicle.id,
                position
              );

            }

          }
        );

        positionsRef.current =
          updatedPositions;

        // ===================================================
        // UPDATE ROAD COLORS
        // ===================================================
        //
        // ONLY LOCAL TRAFFIC ZONES ARE COLORED.
        //
        // IMPORTANT:
        // We do NOT color the whole route.
        // ===================================================

        if (
          timestamp -
            lastRoadColorUpdateRef.current >=
          ROAD_COLOR_UPDATE_INTERVAL
        ) {

          lastRoadColorUpdateRef.current =
            timestamp;

          const allTrafficZones = [];

          routeRef.current.forEach(
            (
              route,
              routeIndex
            ) => {

              const zones =
                getTrafficRoadZones(
                  route,
                  routeIndex,
                  collisionSafeVehicles
                );

              allTrafficZones.push(
                ...zones
              );

            }
          );

          setRoadTrafficSegments(
            allTrafficZones
          );

        }

        // ===================================================
        // REAL-TIME TRAFFIC ANALYSIS
        // ===================================================

        if (
          timestamp -
            lastMetricsUpdateRef.current >=
          METRICS_UPDATE_INTERVAL
        ) {

          lastMetricsUpdateRef.current =
            timestamp;

          const metrics =
            calculateTrafficMetrics(
              collisionSafeVehicles,
              updatedPositions
            );

          setTrafficMetrics(
            metrics
          );

        }

        // ===================================================
        // MESSAGE
        // ===================================================

        const metrics =
          calculateTrafficMetrics(
            collisionSafeVehicles,
            updatedPositions
          );

        if (
          metrics.level ===
          "HEAVY CONGESTION"
        ) {

          setMessage(
            "🔴 Heavy congestion detected near monitored GPS area..."
          );

        } else if (
          metrics.level ===
          "HIGH"
        ) {

          setMessage(
            "🟠 High traffic detected near monitored area..."
          );

        } else if (
          metrics.level ===
          "MODERATE"
        ) {

          setMessage(
            "🟡 Moderate traffic detected near monitored area..."
          );

        } else {

          setMessage(
            "🟢 Traffic flow is currently normal..."
          );

        }

        // ===================================================
        // COMPLETION
        // ===================================================

        const allVehiclesFinished =
          spawned >=
            TOTAL_VEHICLES &&

          collisionSafeVehicles.length ===
            TOTAL_VEHICLES &&

          collisionSafeVehicles.every(
            vehicle =>
              vehicle.finished
          );

        if (
          allVehiclesFinished
        ) {

          setSimulationComplete(
            true
          );

          setMessage(
            "Traffic simulation completed successfully."
          );

          return;

        }

        animationRef.current =
          requestAnimationFrame(
            animate
          );

      };

    animationRef.current =
      requestAnimationFrame(
        animate
      );

    return () => {

      if (
        spawnTimer
      ) {

        clearInterval(
          spawnTimer
        );

      }

      if (
        animationRef.current
      ) {

        cancelAnimationFrame(
          animationRef.current
        );

      }

      lastTimeRef.current =
        null;

    };

  }, [
    loading,
    routes.length,
  ]);

  // =========================================================
  // COMPLETE TIMER
  // =========================================================

  useEffect(() => {

    if (!simulationComplete) {
      return;
    }
  
    const completeTimer = setTimeout(() => {
  
      onComplete();
  
    }, 30000);
  
    return () => {
      clearTimeout(completeTimer);
    };
  
  }, [simulationComplete]);
  

  // =========================================================
  // LOADING
  // =========================================================

  if (
    loading
  ) {

    return (

      <div
        className="
          simulation-overlay
        "
      >

        <div
          className="
            simulation-modal
            simulation-loading-modal
          "
        >

          <div
            className="
              simulation-loading
            "
          >

            <div
              className="
                simulation-spinner
              "
            />

            <h2>
              🚦 Preparing Traffic Simulation
            </h2>

            <p>
              {message}
            </p>

          </div>

        </div>

      </div>

    );

  }

  // =========================================================
  // MAIN UI
  // =========================================================

  if (!showPopup) {
    return null;
  }

  return (

    <div
      className="
        simulation-overlay
      "
    >

      <div
        className="
          simulation-modal
        "
      >

        {/* HEADER */}

        <div
          className="
            simulation-modal-header
          "
          style={{ position: "relative" }}
        >

          <div>

            <h2>
              🚦 Real-Time Traffic Simulation
            </h2>

            <p>
              26 virtual users are moving
              through the road network
            </p>

          </div>

          <div
            className="
              simulation-counter
            "
          >

            {simulationComplete
              ? "✓ Complete"
              : `${currentVehicle} / ${TOTAL_VEHICLES}`}

          </div>

          <button
  onClick={() => setShowPopup(false)}
  style={{
    position: "absolute",
    top: "12px",
    right: "12px",
    width: "34px",
    height: "34px",
    border: "none",
    borderRadius: "50%",
    background: "#ef4444",
    color: "white",
    fontSize: "20px",
    fontWeight: "bold",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10000,
  }}
  aria-label="Close simulation"
>
  ×
</button>

        </div>

        {/* PROGRESS */}

        <div
          className="
            simulation-progress
          "
        >

          <div
            className="
              simulation-progress-fill
            "
            style={{
              width:
                `${
                  (
                    currentVehicle /
                    TOTAL_VEHICLES
                  ) *
                    100
                }%`,
            }}
          />

        </div>

        {/* LIVE TRAFFIC METRICS */}

        <div
          style={{
            display:
              "grid",

            gridTemplateColumns:
              "repeat(5, 1fr)",

            gap:
              "10px",

            padding:
              "12px 16px",

            background:
              "#f8fafc",

            borderBottom:
              "1px solid #e2e8f0",
          }}
        >

          <div
            style={{
              padding:
                "10px",

              borderRadius:
                "10px",

              background:
                getTrafficColor(
                  trafficMetrics.level
                ),

              color:
                "white",

              textAlign:
                "center",
            }}
          >

            <div
              style={{
                fontSize:
                  "11px",

                fontWeight:
                  "700",

                opacity:
                  0.9,
              }}
            >
              TRAFFIC LEVEL
            </div>

            <strong
              style={{
                fontSize:
                  "14px",
              }}
            >
              {trafficMetrics.level}
            </strong>

          </div>

          <div
            className="
              simulation-info-card
            "
          >

            <span>
              📊
            </span>

            <div>

              <strong>
                Congestion Score
              </strong>

              <p>
                {trafficMetrics.score} / 100
              </p>

            </div>

          </div>

          <div
            className="
              simulation-info-card
            "
          >

            <span>
              🚗
            </span>

            <div>

              <strong>
                In Monitored Area
              </strong>

              <p>
                {trafficMetrics.vehiclesInArea}
              </p>

            </div>

          </div>

          <div
            className="
              simulation-info-card
            "
          >

            <span>
              ⚡
            </span>

            <div>

              <strong>
                Avg Speed
              </strong>

              <p>
                {trafficMetrics.averageSpeed} m/s
              </p>

            </div>

          </div>

          <div
            className="
              simulation-info-card
            "
          >

            <span>
              🛑
            </span>

            <div>

              <strong>
                Stopped
              </strong>

              <p>
                {trafficMetrics.stoppedVehicles}
              </p>

            </div>

          </div>

        </div>

        {/* MAP */}

        <div
          className="
            simulation-map-wrapper
          "
        >

          <MapContainer
            center={[
              latitude,
              longitude,
            ]}
            zoom={15}
            className="
              simulation-map
            "
          >

            <MapResizeHandler />

            <TileLayer
              attribution="
                &copy;
                OpenStreetMap contributors
              "
              url="
                https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png
              "
            />

            {/* =================================================
                BASE ROAD NETWORK
            ================================================= */}

            {routes.map(
              (
                roadRoute,
                index
              ) => (

                <Polyline
                  key={
                    `base-road-${index}`
                  }

                  positions={
                    roadRoute.points.map(
                      point => [
                        point.lat,
                        point.lon,
                      ]
                    )
                  }

                  pathOptions={{
                    color:
                      "#2563eb",

                    weight:
                      5,

                    opacity:
                      0.25,

                    lineCap:
                      "round",

                    lineJoin:
                      "round",
                  }}

                />

              )
            )}

            {/* =================================================
                LOCAL DYNAMIC TRAFFIC
            =================================================
            
                IMPORTANT:
            
                These lines DO NOT represent the entire route.
            
                They are only rendered around actual
                slow/stopped vehicles.
            
                No vehicle:
                    normal base road
            
                Cars slowing:
                    yellow local area
            
                Cars stopping:
                    orange local area
            
                Many cars stopped:
                    red local area
            ================================================= */}

            {roadTrafficSegments.map(
              segment => (

                <Polyline
                  key={
                    `traffic-${segment.key}`
                  }

                  positions={
                    segment.positions
                  }

                  pathOptions={{
                    color:
                      segment.color,

                    weight:
                      8,

                    opacity:
                      0.95,

                    lineCap:
                      "round",

                    lineJoin:
                      "round",
                  }}

                />

              )
            )}

            {/* =================================================
                ALL VEHICLES
            ================================================= */}

            {vehicles.map(
              vehicle => {

                const route =
                  routeRef.current[
                    vehicle.routeIndex
                  ];

                if (
                  !route
                ) {
                  return null;
                }

                const position =
                  getPositionOnRoute(
                    route,
                    vehicle.distance
                  );

                if (
                  !position
                ) {
                  return null;
                }

                return (

                  <Marker

                    key={
                      vehicle.id
                    }

                    position={[
                      position.lat,
                      position.lon,
                    ]}

                    icon={
                      createVehicleIcon(
                        vehicle.type,
                        position.heading
                      )
                    }

                    zIndexOffset={
                      vehicle.finished
                        ? 900
                        : 1000
                    }

                  />

                );

              }
            )}

          </MapContainer>

          {/* STATUS */}

          <div
            className="
              simulation-map-status
            "
          >

            <span>

              {trafficMetrics.level ===
              "HEAVY CONGESTION"
                ? "🔴"
                : trafficMetrics.level ===
                  "HIGH"
                ? "🟠"
                : trafficMetrics.level ===
                  "MODERATE"
                ? "🟡"
                : "🟢"}

              {" LIVE TRAFFIC ANALYSIS"}

            </span>

            <strong>

              {simulationComplete
                ? "Traffic simulation completed"
                : message}

            </strong>

          </div>

        </div>

        {/* BOTTOM CARDS */}

        <div
          className="
            simulation-bottom
          "
        >

          <div
            className="
              simulation-info-card
            "
          >

            <span>
              👥
            </span>

            <div>

              <strong>
                Virtual Users
              </strong>

              <p>
                {vehicles.length} / {TOTAL_VEHICLES} generated
              </p>

            </div>

          </div>

          <div
            className="
              simulation-info-card
            "
          >

            <span>
              📍
            </span>

            <div>

              <strong>
                Monitoring Area
              </strong>

              <p>
                {trafficMetrics.vehiclesInArea} vehicles within{" "}
                {CONGESTION_DISTANCE}m
              </p>

            </div>

          </div>

          <div
            className="
              simulation-info-card
            "
          >

            <span>
              📡
            </span>

            <div>

              <strong>
                Traffic Density
              </strong>

              <p>
                {trafficMetrics.density} vehicles / 100m
              </p>

            </div>

          </div>

        </div>

        {/* AI DETECTION */}

        <div
          style={{
            margin:
              "0 16px 16px",

            padding:
              "14px 16px",

            borderRadius:
              "12px",

            background:
              "#f8fafc",

            border:
              "1px solid #e2e8f0",

            display:
              "flex",

            alignItems:
              "center",

            justifyContent:
              "space-between",

            gap:
              "20px",
          }}
        >

          <div>

            <strong>
              🤖 AI Traffic Analysis
            </strong>

            <p
              style={{
                margin:
                  "4px 0 0",

                color:
                  "#64748b",

                fontSize:
                  "13px",
              }}
            >

              {simulationComplete
                ? "Real-time mobility analysis completed."
                : trafficMetrics.level ===
                  "HEAVY CONGESTION"
                ? "AI detected heavy congestion conditions."
                : trafficMetrics.level ===
                  "HIGH"
                ? "AI detected high traffic density."
                : trafficMetrics.level ===
                  "MODERATE"
                ? "AI detected moderate traffic conditions."
                : "AI is monitoring normal traffic flow."}

            </p>

          </div>

          <div
            style={{
              minWidth:
                "100px",

              textAlign:
                "right",
            }}
          >

            <strong
              style={{
                fontSize:
                  "20px",

                color:
                  getTrafficColor(
                    trafficMetrics.level
                  ),
              }}
            >

              {trafficMetrics.score}

            </strong>

            <div
              style={{
                fontSize:
                  "11px",

                color:
                  "#64748b",
              }}
            >
              CONGESTION SCORE
            </div>

          </div>

        </div>

        {/* COMPLETE */}

        {simulationComplete && (

          <div
            className="
              simulation-complete
            "
          >

            <span>
              ✅
            </span>

            <div>

              <strong>
                Simulation Complete
              </strong>

              <p>
                All 26 virtual vehicles have
                completed the traffic simulation.
                Real-time congestion analysis has
                been calculated from vehicle speed,
                density, location and stopped vehicles.
              </p>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}

export default TrafficSimulation;