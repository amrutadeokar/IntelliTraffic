from fastapi import APIRouter
from app.routes.traffic import active_users
from app.services.traffic_detector import detect_congestion

router = APIRouter()

@router.get("/start")
def start_simulation():

    users = list(active_users.values())

    if len(users) == 0:
        return {
            "message": "No active users found."
        }

    clusters = detect_congestion(users)

    return {
        "simulation_running": True,
        "active_users": len(users),
        "traffic_detected": len(clusters) > 0,
        "clusters": clusters
    }