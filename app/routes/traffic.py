import random
import requests
import math
from datetime import datetime
import os

from fastapi import APIRouter, Depends
from pydantic import BaseModel

from app.routes.auth import get_current_user
from app.services.traffic_detector import detect_congestion

from dotenv import load_dotenv

load_dotenv()

GEOAPIFY_API_KEY = os.getenv("GEOAPIFY_API_KEY")

router = APIRouter()

# ===================================================
# Store latest user locations (temporary - in memory)
# ===================================================

active_users = {}

print("=" * 60)
print("TRAFFIC MODULE LOADED")
print("FILE:", __file__)
print("ACTIVE_USERS ID:", id(active_users))
print("=" * 60)


# ===================================================
# Request Model
# ===================================================

class LocationUpdate(BaseModel):
    latitude: float
    longitude: float
    accuracy: float


# ===================================================
# Update User Location
# ===================================================

@router.post("/update-location")
def update_location(
    data: LocationUpdate,
    current_user: dict = Depends(get_current_user)
):

    print("\n========== UPDATE LOCATION ==========")
    print("ACTIVE_USERS ID:", id(active_users))

    email = current_user["email"]

    active_users[email] = {
        "email": email,
        "latitude": data.latitude,
        "longitude": data.longitude,
        "accuracy": data.accuracy,
        "updated_at": datetime.now().strftime("%H:%M:%S")
    }

    print("Location received from:", email)
    print("Current active users:")
    print(active_users)
    print("=====================================\n")

    return {
        "message": "Location updated successfully",
        "location": active_users[email]
    }


# ===================================================
# Get Active Users
# ===================================================

@router.get("/active-users")
def get_active_users():

    print("\n========== ACTIVE USERS ==========")
    print("ACTIVE_USERS ID:", id(active_users))
    print(active_users)
    print("==================================\n")

    return list(active_users.values())


def calculate_distance(lat1, lon1, lat2, lon2):
    return math.sqrt(
        (lat1 - lat2) ** 2 +
        (lon1 - lon2) ** 2
    )


def find_nearest_police_station(lat, lon):

    url = "https://api.geoapify.com/v2/places"

    params = {
        "categories": "service.police",
        "filter": f"circle:{lon},{lat},10000",
        "bias": f"proximity:{lon},{lat}",
        "limit": 1,
        "apiKey": GEOAPIFY_API_KEY
    }

    try:

        response = requests.get(url, params=params, timeout=10)
        print("Status Code:", response.status_code)
        print(response.text)

        data = response.json()

        features = data.get("features", [])

        if not features:
            return {
                "name": "No Police Station Found",
                "distance": None,
                "address": None
            }

        props = features[0]["properties"]

        return {
            "name": props.get("name", "Police Station"),
            "distance": props.get("distance"),
            "address": props.get("formatted"),
            "latitude": props.get("lat"),
            "longitude": props.get("lon")
        }

    except Exception as e:

        print("Geoapify Error:", e)

        return {
            "name": "Unknown",
            "distance": None,
            "address": None
        }

def get_route_time(start_lat, start_lon, end_lat, end_lon):

    url = "https://api.geoapify.com/v1/routing"

    params = {
        "waypoints": f"{start_lat},{start_lon}|{end_lat},{end_lon}",
        "mode": "drive",
        "apiKey": GEOAPIFY_API_KEY
    }

    try:

        response = requests.get(url, params=params, timeout=10)

        response.raise_for_status()

        data = response.json()

        print("ROUTING API CALLED")

        print(data)

        properties = data["features"][0]["properties"]

        distance = properties["distance"] / 1000
        time = properties["time"] / 60

        geometry = data["features"][0]["geometry"]

        if geometry["type"] == "MultiLineString":

            route = []

            for segment in geometry["coordinates"]:
                for point in segment:
                    route.append([point[1], point[0]])

        else:

            route = [
                [point[1], point[0]]
                for point in geometry["coordinates"]
            ]

        return round(distance, 2), int(round(time)), route

    except Exception as e:

        print("Routing Error:", e)

        return None, None, []

# ===================================================
# Detect Traffic Congestion
# ===================================================

@router.get("/detect")
def detect_traffic():

    print("\n========== DETECT ==========")
    print("ACTIVE_USERS ID:", id(active_users))
    print(active_users)

    users = list(active_users.values())

    clusters = detect_congestion(users)

    print("Traffic detected:", len(clusters) > 0)
    print("============================\n")

    if len(clusters) > 0:

        cluster = clusters[0]

        # Simple congestion score
        congestion_score = min(cluster["user_count"] * 4, 100)

        # Simulated average speed
        average_speed = max(10, 45 - cluster["user_count"])

        # Temporary values (next we'll make these dynamic)
        response_time = max(3, 15 - cluster["user_count"] // 2)

        lat = cluster["center_latitude"]
        lon = cluster["center_longitude"]

        try:

            response = requests.get(
                "https://nominatim.openstreetmap.org/reverse",
                params={
                    "format": "json",
                    "lat": lat,
                    "lon": lon
                },
                headers={
                    "User-Agent": "AI-CityServe"
                },
                timeout=5
            )

            data = response.json()

            address = data.get("address", {})

            congestion_area = (
                address.get("suburb")
                or address.get("neighbourhood")
                or address.get("city_district")
                or address.get("town")
                or address.get("village")
                or address.get("city")
                or "Unknown"
            )

        except Exception:

            congestion_area = "Unknown"

        station = find_nearest_police_station(
            cluster["center_latitude"],
            cluster["center_longitude"]
        )

        police_station = station["name"]
        police_distance = station["distance"]
        police_address = station["address"]

        # road_distance, response_time, route = get_route_time(
        #     station["latitude"],
        #     station["longitude"],
        #     lat,
        #     lon
        # )

        if station.get("latitude") is not None and station.get("longitude") is not None:
            road_distance, route_time, route = get_route_time(
               station["latitude"],
               station["longitude"],
               lat,
               lon
            )

            if route_time is not None:
                response_time = route_time
        else:
            road_distance = None
            route = []

        officers = [
           "Officer Patil",
           "Officer Shinde",
           "Officer Jadhav",
           "Officer Pawar",
           "Officer Deshmukh"
        ]

        vehicles = [
            "MH14 AB 4521",
            "MH14 CD 2187",
            "MH14 XY 8842",
            "MH14 PQ 9988",
            "MH14 TT 2210"
        ]

        assigned_officer = random.choice(officers)
        assigned_vehicle = random.choice(vehicles)
        dispatch_status = "En Route"

    else:
        congestion_score = 0
        average_speed = 45
        congestion_area = "--"
        police_station = "--"
        police_distance = "--"
        police_address = "--"
        response_time = "--"
        route = []
        road_distance = "--"
        assigned_officer = "--"
        assigned_vehicle = "--"
        dispatch_status = "--"
        

    return {

        "active_users": len(users),

        "traffic_detected": len(clusters) > 0,

        "clusters": clusters,

        "congestion_score": congestion_score,
  
        "average_speed": average_speed,

        "congestion_area": congestion_area,

        "police_station": police_station,

        "police_distance": police_distance,

        "police_address": police_address,

        "road_distance": road_distance,

        "response_time": response_time,

        "route": route,
       
        "assigned_officer": assigned_officer,
         
        "assigned_vehicle": assigned_vehicle,
        
        "dispatch_status": dispatch_status,

    }

# ===================================================
# Start Traffic Simulation
# ===================================================

@router.get("/simulate")
def simulate_traffic():

    print("\n========== SIMULATION ==========")
    print("ACTIVE_USERS ID:", id(active_users))
    print("Current users:")
    print(active_users)

    users = list(active_users.values())

    if len(users) == 0:
        print("No active users found.\n")
        return {
            "message": "No active users found."
        }

    base = users[0]

    print("Using base user:", base["email"])

    # Create 25 nearby virtual users
    for i in range(25):

        fake_email = f"virtual{i}@demo.com"

        active_users[fake_email] = {
            "email": fake_email,
            "latitude": base["latitude"] + random.uniform(-0.00025, 0.00025),
            "longitude": base["longitude"] + random.uniform(-0.00025, 0.00025),
            "accuracy": random.uniform(5, 20),
            "updated_at": datetime.now().strftime("%H:%M:%S")
        }

    print("Simulation completed.")
    print("Total users:", len(active_users))
    print("===============================\n")

    return {
        "message": "Traffic simulation started",
        "total_active_users": len(active_users)
    }