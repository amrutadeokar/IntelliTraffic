from fastapi import APIRouter
import requests

router = APIRouter()


@router.get("/")
def police_home():
    return {
        "message": "Police Dashboard API"
    }


@router.get("/dashboard")
def police_dashboard():

    response = requests.get("http://127.0.0.1:8000/traffic/detect")

    return response.json()