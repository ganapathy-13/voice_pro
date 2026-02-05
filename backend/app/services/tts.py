import openai
from app.core.config import settings
import os
import uuid

class TTSService:
    def __init__(self):
        if settings.OPENAI_API_KEY:
            openai.api_key = settings.OPENAI_API_KEY
        self.output_dir = "uploads/response"
        os.makedirs(self.output_dir, exist_ok=True)

    async def generate_audio(self, text: str) -> str:
        """
        Generates speech from text using OpenAI TTS.
        Returns the filename of the generated audio.
        """
        try:
            client = openai.OpenAI(api_key=settings.OPENAI_API_KEY)
            
            response = client.audio.speech.create(
                model="tts-1",
                voice="nova", # 'alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'
                input=text
            )
            
            filename = f"response_{uuid.uuid4()}.mp3"
            file_path = os.path.join(self.output_dir, filename)
            
            response.stream_to_file(file_path)
            
            return filename
        except Exception as e:
            print(f"TTS Error: {e}")
            return None

tts_service = TTSService()
