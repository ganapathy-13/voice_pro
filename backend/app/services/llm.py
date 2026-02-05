import openai
import json
from app.core.config import settings
from app.core.prompts import THERAPIST_SYSTEM_PROMPT

class LLMService:
    def __init__(self):
        if settings.OPENAI_API_KEY:
            openai.api_key = settings.OPENAI_API_KEY

    async def get_response(self, user_text: str, history: list = []):
        """
         sends text + history to LLM and returns the structured JSON response.
        """
        messages = [{"role": "system", "content": THERAPIST_SYSTEM_PROMPT}]
        
        # Append limited history (e.g., last 5 turns)
        messages.extend(history[-10:]) 
        
        messages.append({"role": "user", "content": user_text})

        try:
            # Using new OpenAI library syntax (v1.0+)
            # If using older version, this might need adjustment to openai.ChatCompletion.create
            client = openai.OpenAI(api_key=settings.OPENAI_API_KEY)
            
            completion = client.chat.completions.create(
                model="gpt-4-turbo-preview",  # Or gpt-3.5-turbo-json
                messages=messages,
                response_format={"type": "json_object"}, # Ensure JSON output
                temperature=0.7
            )
            
            content = completion.choices[0].message.content
            parsed_response = json.loads(content)
            return parsed_response

        except Exception as e:
            print(f"LLM Error: {e}")
            # Fallback safe response
            return {
                "emotion": "neutral",
                "confidence": 0.0,
                "response": "I'm having a little trouble connecting right now, but I'm here. Can you say that again?"
            }

llm_service = LLMService()
