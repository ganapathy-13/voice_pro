from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from app.services.auth import auth_service

router = APIRouter()

class EmailRequest(BaseModel):
    email: EmailStr

class OTPRequest(BaseModel):
    email: EmailStr
    otp: str

@router.post("/send-otp")
async def send_otp(request: EmailRequest):
    # 1. Generate OTP
    otp = auth_service.generate_otp()
    
    # 2. Store OTP
    auth_service.store_otp(request.email, otp)
    
    # 3. Send Email
    try:
        await auth_service.send_otp_email(request.email, otp)
        return {"message": "OTP sent successfully"}
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Failed to send email. Check server logs.")

@router.post("/verify-otp")
async def verify_otp(request: OTPRequest):
    is_valid = auth_service.verify_otp(request.email, request.otp)
    
    if not is_valid:
        raise HTTPException(status_code=400, detail="Invalid OTP")
    
    return {"message": "Login successful", "token": "temp-session-token"} # In real app, return JWT
