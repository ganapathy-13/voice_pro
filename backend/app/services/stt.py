import openai
from app.core.config import settings
import os

class STTService:
    def __init__(self):
        # Initialize OpenAI client if using API
        if settings.OPENAI_API_KEY:
            openai.api_key = settings.OPENAI_API_KEY

    async def transcribe(self, file_path: str) -> str:
        """
        Transcribes audio file using OpenAI Whisper API.
        """
        if not os.path.exists(file_path):
            return ""

        try:
            with open(file_path, "rb") as audio_file:
                # Using the standard OpenAI library structure
                # Note: This might need adjustment based on specific library version in environment
                transcript = openai.Audio.transcribe(
                    model="whisper-1", 
                    file=audio_file
                )
            return transcript["text"]
        except Exception as e:
            print(f"STT Error: {e}")
            return "Error transcribing audio."

stt_service = STTService()
