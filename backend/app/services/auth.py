from fastapi_mail import FastMail, MessageSchema, ConnectionConfig, MessageType
from app.core.config import settings
import random
import string

# 1. Config for FastAPI-Mail
conf = ConnectionConfig(
    MAIL_USERNAME=settings.MAIL_USERNAME,
    MAIL_PASSWORD=settings.MAIL_PASSWORD,
    MAIL_FROM=settings.MAIL_FROM,
    MAIL_PORT=settings.MAIL_PORT,
    MAIL_SERVER="smtp.gmail.com",
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True,
    VALIDATE_CERTS=True
)

class AuthService:
    def __init__(self):
        self.otp_storage = {} # Temporary in-memory storage {email: otp}

    def generate_otp(self, length=6):
        return ''.join(random.choices(string.digits, k=length))

    async def send_otp_email(self, email: str, otp: str):
        message = MessageSchema(
            subject="Your VoiceTherapist Login Code",
            recipients=[email],
            body=f"<p>Your verification code is: <strong>{otp}</strong></p>",
            subtype=MessageType.html
        )
        
        fm = FastMail(conf)
        await fm.send_message(message)
    
    def store_otp(self, email: str, otp: str):
        self.otp_storage[email] = otp
    
    def verify_otp(self, email: str, otp: str) -> bool:
        if email in self.otp_storage and self.otp_storage[email] == otp:
            del self.otp_storage[email] # One-time use
            return True
        return False

auth_service = AuthService()
