"""Registration and credential endpoints."""

from fastapi import APIRouter, Depends, HTTPException, status

from api.dependencies import get_current_user
from core.security import create_access_token, hash_password, verify_password
from models.user import TokenResponse, User, UserLogin, UserRead, UserRegister

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


def user_to_read(user: User) -> UserRead:
    return UserRead(
        id=str(user.id),
        companyName=user.company_name,
        email=user.email,
        role=user.role,
        gstNumber=user.gst_number,
        location=user.location,
        esgMetrics=user.esg_metrics,
    )


@router.post("/register", response_model=UserRead, status_code=status.HTTP_201_CREATED)
async def register(payload: UserRegister) -> UserRead:
    existing_user = await User.find_one(User.email == payload.email.lower())
    if existing_user:
        raise HTTPException(status_code=409, detail="An account already exists for this email")

    user = User(
        companyName=payload.company_name,
        email=payload.email.lower(),
        role=payload.role,
        gstNumber=payload.gst_number,
        location=payload.location,
        password_hash=hash_password(payload.password),
    )
    await user.insert()
    return user_to_read(user)


@router.post("/login", response_model=TokenResponse)
async def login(payload: UserLogin) -> TokenResponse:
    user = await User.find_one(User.email == payload.email.lower())
    if user is None or not verify_password(payload.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return TokenResponse(access_token=create_access_token(str(user.id)))


@router.get("/me", response_model=UserRead)
async def get_profile(current_user: User = Depends(get_current_user)) -> UserRead:
    """Return the authenticated company profile used by the frontend session."""
    return user_to_read(current_user)
