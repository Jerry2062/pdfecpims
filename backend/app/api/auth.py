"""
api/auth.py

Authentication route handlers for DFECPIMS.

Endpoints:
  GET  /auth/setup-status     — open: is the system initialised?
  POST /auth/setup            — open: create first supervisor (locked once any user exists)
  POST /auth/login            — open (no auth required)
  POST /auth/register         — supervisor only
  GET  /auth/me               — any authenticated user
  POST /auth/change-password  — any authenticated user (self-service)
  GET  /auth/users            — supervisor only (user list)
"""

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.core.dependencies import (
    get_current_user,
    require_supervisor,
)
from app.core.security import TokenPayload, verify_password
from app.models.user import UserRole
from app.schemas.auth import (
    LoginRequest,
    MeResponse,
    PasswordChangeRequest,
    TokenResponse,
    UserCreate,
    UserResponse,
)
from app.services.auth_service import AuthService
from app.services.user_service import UserService


router = APIRouter(prefix="/auth", tags=["Authentication"])


# ─── GET /auth/setup-status ───────────────────────────────────────────────────

@router.get(
    "/setup-status",
    summary="Check whether the system has been initialised",
    status_code=status.HTTP_200_OK,
)
async def setup_status(db: AsyncSession = Depends(get_db)) -> dict:
    """
    Returns {"initialised": true/false}.
    Frontend calls this on boot to decide whether to show the Setup screen
    or the normal Login screen. No authentication required.
    """
    service = UserService(db)
    users = await service.list_users()
    return {"initialised": len(users) > 0}


# ─── POST /auth/setup ─────────────────────────────────────────────────────────

@router.post(
    "/setup",
    response_model=UserResponse,
    summary="Create the first supervisor account (locked once any user exists)",
    status_code=status.HTTP_201_CREATED,
)
async def setup_first_user(
    data: UserCreate,
    db: AsyncSession = Depends(get_db),
) -> UserResponse:
    """
    Bootstrap endpoint — creates the very first supervisor account.

    Only succeeds when zero users exist. Returns 409 if any user is
    already registered, permanently locking this endpoint out.
    No authentication required (there is nobody to authenticate with yet).
    The submitted role is ignored — the first account is always supervisor.
    """
    service = UserService(db)
    existing = await service.list_users()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=(
                "System already initialised. "
                "This endpoint is locked once any user exists."
            ),
        )

    # Force supervisor role regardless of what was submitted
    supervisor_data = UserCreate(
        name=data.name,
        email=data.email,
        password=data.password,
        role=UserRole.supervisor,
    )
    user = await service.create_user(supervisor_data)
    await db.commit()
    await db.refresh(user)
    return UserResponse.model_validate(user)


# ─── POST /auth/login ─────────────────────────────────────────────────────────

@router.post(
    "/login",
    response_model=TokenResponse,
    summary="Authenticate and receive a JWT token",
    status_code=status.HTTP_200_OK,
)
async def login(
    data: LoginRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
) -> TokenResponse:
    """
    Authenticate with email and password. Returns a JWT Bearer token.
    Login failures are written to the audit log regardless of reason.
    """
    client_ip: Optional[str] = request.client.host if request.client else None
    service = AuthService(db)
    try:
        return await service.login(data, client_ip=client_ip)
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e),
            headers={"WWW-Authenticate": "Bearer"},
        )


# ─── POST /auth/register ──────────────────────────────────────────────────────

@router.post(
    "/register",
    response_model=UserResponse,
    summary="Create a new user account (supervisor only)",
    status_code=status.HTTP_201_CREATED,
)
async def register(
    data: UserCreate,
    db: AsyncSession = Depends(get_db),
    current_user: TokenPayload = Depends(require_supervisor),
) -> UserResponse:
    """
    Create a new DFECPIMS user account. Restricted to supervisors.
    """
    service = UserService(db)
    try:
        user = await service.create_user(data)
        await db.commit()
        await db.refresh(user)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(e))
    return UserResponse.model_validate(user)


# ─── GET /auth/me ─────────────────────────────────────────────────────────────

@router.get(
    "/me",
    response_model=MeResponse,
    summary="Return the currently authenticated user's identity",
    status_code=status.HTTP_200_OK,
)
async def get_me(
    current_user: TokenPayload = Depends(get_current_user),
) -> MeResponse:
    """Reads from JWT payload — no database query."""
    return MeResponse(
        user_id=current_user.user_id,
        name=current_user.name,
        role=current_user.role,
    )


# ─── POST /auth/change-password ───────────────────────────────────────────────

@router.post(
    "/change-password",
    summary="Change your own password",
    status_code=status.HTTP_200_OK,
)
async def change_password(
    data: PasswordChangeRequest,
    db: AsyncSession = Depends(get_db),
    current_user: TokenPayload = Depends(get_current_user),
) -> dict:
    """Requires the current password for verification."""
    user_service = UserService(db)
    user = await user_service.get_by_id(current_user.user_id)
    if user is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found.")
    if not verify_password(data.current_password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect.",
        )
    await user_service.update_password(user, data.new_password)
    await db.commit()
    return {"message": "Password updated successfully."}


# ─── GET /auth/users ──────────────────────────────────────────────────────────

@router.get(
    "/users",
    response_model=list[UserResponse],
    summary="List all user accounts (supervisor only)",
    status_code=status.HTTP_200_OK,
)
async def list_users(
    db: AsyncSession = Depends(get_db),
    _: TokenPayload = Depends(require_supervisor),
) -> list[UserResponse]:
    """Return all registered users. Supervisor-only."""
    service = UserService(db)
    users = await service.list_users()
    return [UserResponse.model_validate(u) for u in users]