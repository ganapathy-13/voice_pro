from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    APP_NAME: str = "Voice Therapist"
    OPENAI_API_KEY: str = ""
    DATABASE_URL: str = "sqlite:///./voice_pro.db"
    
    # Mail Settings
    MAIL_USERNAME: str = ""
    MAIL_PASSWORD: str = ""
    MAIL_FROM: str = ""
    MAIL_PORT: int = 587
    MAIL_SERVER: str = "smtp.gmail.com"

    class Config:
        env_file = ".env"

settings = Settings()
