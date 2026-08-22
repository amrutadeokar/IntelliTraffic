from math import radians, sin, cos, sqrt, atan2

# ==========================
# CONFIGURATION
# ==========================

MIN_USERS_FOR_TRAFFIC = 5
TRAFFIC_RADIUS_METERS = 100

# ==========================
# DISTANCE CALCULATION
# ==========================

def calculate_distance(lat1, lon1, lat2, lon2):

    R = 6371000  # Earth radius in meters

    lat1 = radians(lat1)
    lon1 = radians(lon1)
    lat2 = radians(lat2)
    lon2 = radians(lon2)

    dlat = lat2 - lat1
    dlon = lon2 - lon1

    a = (
        sin(dlat / 2) ** 2
        + cos(lat1) * cos(lat2) * sin(dlon / 2) ** 2
    )

    c = 2 * atan2(sqrt(a), sqrt(1 - a))

    return R * c


# ==========================
# CONGESTION DETECTION
# ==========================

def detect_congestion(active_users):

    traffic_clusters = []
    processed_users = set()

    for user in active_users:

        # Skip if this user is already part of a detected cluster
        if user["email"] in processed_users:
            continue

        nearby_users = []

        for other in active_users:

            distance = calculate_distance(
                user["latitude"],
                user["longitude"],
                other["latitude"],
                other["longitude"]
            )

            if distance <= TRAFFIC_RADIUS_METERS:
                nearby_users.append(other)

        if len(nearby_users) >= MIN_USERS_FOR_TRAFFIC:

            traffic_clusters.append({
                "center_latitude": user["latitude"],
                "center_longitude": user["longitude"],
                "user_count": len(nearby_users),
                "users": nearby_users
            })

            # Mark every nearby user as already processed
            for nearby in nearby_users:
                processed_users.add(nearby["email"])

    return traffic_clusters