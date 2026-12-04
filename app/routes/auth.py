import os
from fastapi import APIRouter, HTTPException, Depends, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from passlib.context import CryptContext
from jose import jwt, JWTError
from datetime import datetime, timedelta
from app.database import users_collection
from app.models import UserRegister

router = APIRouter(tags=["Authentication"])

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
SECRET_KEY = os.getenv("SECRET_KEY", "local-development-secret")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def create_access_token(data: dict, expires_delta: timedelta = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

@router.post("/register", status_code=status.HTTP_201_CREATED)
def register_user(user: UserRegister):
    if users_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    hashed = pwd_context.hash(user.password)
    users_collection.insert_one({
        "email": user.email,
        "password": hashed,
        "role": "user",
        "department": None,
        "created_at": datetime.utcnow()
    })
    return {"message": "User registered successfully"}

# @router.post("/login")
# def login_user(form_data: OAuth2PasswordRequestForm = Depends()):
#     user = users_collection.find_one({"email": form_data.username})
#     if not user or not pwd_context.verify(form_data.password, user["password"]):
#         raise HTTPException(status_code=401, detail="Invalid credentials")
#     token = create_access_token({"sub": user["email"]})
#     return {
#         "access_token": token,
#         "token_type": "bearer",
#         "role": user.get("role", "user"),
#         "department": user.get("department")
#     }

@router.post("/login")
def login_user(form_data: OAuth2PasswordRequestForm = Depends()):

    email = form_data.username.strip().lower()

    print("LOGIN EMAIL:", repr(email))

    user = users_collection.find_one({"email": email})

    if not user:
        print("USER NOT FOUND")
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    valid = pwd_context.verify(
        form_data.password,
        user["password"]
    )

    print("USER FOUND:", True)
    print("PASSWORD VALID:", valid)

    if not valid:
        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    token = create_access_token({"sub": user["email"]})

    print("LOGIN SUCCESS")

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": user.get("role", "user"),
        "department": user.get("department")
    }

def get_current_user(token: str = Depends(oauth2_scheme)):
    print("TOKEN RECEIVED:", token)

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        print("PAYLOAD:", payload)

        email = payload.get("sub")
        print("EMAIL:", email)

        if not email:
            raise HTTPException(status_code=401, detail="Invalid token")

        user = users_collection.find_one({"email": email})
        print("USER FOUND:", user)

        if not user:
            raise HTTPException(status_code=401, detail="User not found")

        return {
            "email": user["email"],
            "role": user.get("role", "user"),
            "department": user.get("department"),
        }

    except JWTError as e:
        print("JWT ERROR:", e)
        raise HTTPException(status_code=401, detail="Invalid token")