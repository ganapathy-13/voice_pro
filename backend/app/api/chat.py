from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import FileResponse
from app.services.stt import stt_service
from app.services.llm import llm_service
from app.services.tts import tts_service
import shutil
import os
import uuid

router = APIRouter()

UPLOAD_DIR = "uploads/temp"
RESPONSE_DIR = "uploads/response"
os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(RESPONSE_DIR, exist_ok=True)

@router.post("/voice")
async def handle_voice_chat(file: UploadFile = File(...)):
    # 1. Save File
    file_id = str(uuid.uuid4())
    file_ext = file.filename.split('.')[-1] if '.' in file.filename else "webm"
    file_path = f"{UPLOAD_DIR}/{file_id}.{file_ext}"
    
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail="Failed to save audio file")
    
    # 2. STT
    user_text = await stt_service.transcribe(file_path)
    
    # Cleanup Input File
    try:
        os.remove(file_path)
    except:
        pass
        
    if not user_text:
        return {"error": "No speech detected"}

    # 3. LLM (Emotion + Response)
    llm_result = await llm_service.get_response(user_text, history=[])
    
    # 4. TTS (Generate Audio)
    audio_filename = await tts_service.generate_audio(llm_result["response"])
    
    audio_url = f"/api/chat/audio/{audio_filename}" if audio_filename else None

    return {
        "user_text": user_text,
        "ai_response": llm_result, # { emotion, confidence, response }
        "audio_url": audio_url
    }

@router.get("/audio/{filename}")
async def get_audio(filename: str):
    file_path = os.path.join(RESPONSE_DIR, filename)
    if os.path.exists(file_path):
        return FileResponse(file_path)
    raise HTTPException(status_code=404, detail="Audio file not found")
