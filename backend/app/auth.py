import os
import jwt

from datetime import datetime, timedelta, timezone
from uuid import uuid4

from pwdlib import PasswordHash
from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer

from .store import db


password_hash = PasswordHash.recommended()

security = HTTPBearer(auto_error=False)


def jwt_secret():

    secret = os.getenv("JWT_SECRET", "")

    if len(secret) < 32:

        raise RuntimeError(
            "JWT_SECRET must contain at least "
            "32 characters"
        )

    return secret


def initialize_auth():

    jwt_secret()

    with db() as connection:

        connection.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                created_at TIMESTAMPTZ DEFAULT NOW()
            )
        """)

        connection.execute("""
            ALTER TABLE cases
            ADD COLUMN IF NOT EXISTS owner_id
            TEXT REFERENCES users(id)
        """)


def create_token(user_id):

    return jwt.encode(
        {
            "sub": user_id,
            "iat": datetime.now(timezone.utc),
            "exp": datetime.now(timezone.utc)
                   + timedelta(hours=12)
        },
        jwt_secret(),
        algorithm="HS256"
    )


def register(name, email, password):

    email = email.strip().lower()

    user_id = str(uuid4())

    with db() as connection:

        user = connection.execute("""
            INSERT INTO users
            (id, name, email, password_hash)
            VALUES (%s, %s, %s, %s)

            ON CONFLICT (email) DO NOTHING

            RETURNING id, name, email
        """, (
            user_id,
            name.strip(),
            email,
            password_hash.hash(password)
        )).fetchone()

    if not user:

        raise HTTPException(
            409,
            "Email is already registered"
        )

    return {
        "user": user,
        "access_token": create_token(user_id),
        "token_type": "bearer"
    }


def login(email, password):

    with db() as connection:

        user = connection.execute("""
            SELECT * FROM users
            WHERE email = %s
        """, (
            email.strip().lower(),
        )).fetchone()

    if not user or not password_hash.verify(
        password,
        user["password_hash"]
    ):

        raise HTTPException(
            401,
            "Invalid email or password"
        )

    return {
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"]
        },
        "access_token": create_token(user["id"]),
        "token_type": "bearer"
    }


def current_user(
    credentials=Depends(security)
):

    if not credentials:

        raise HTTPException(
            401,
            "Authentication required"
        )

    try:

        payload = jwt.decode(
            credentials.credentials,
            jwt_secret(),
            algorithms=["HS256"],
            options={"require": ["sub", "exp"]}
        )

        user_id = payload["sub"]

    except jwt.InvalidTokenError:

        raise HTTPException(
            401,
            "Invalid or expired session"
        )

    with db() as connection:

        user = connection.execute("""
            SELECT id, name, email
            FROM users
            WHERE id = %s
        """, (user_id,)).fetchone()

    if not user:

        raise HTTPException(
            401,
            "User not found"
        )

    return user