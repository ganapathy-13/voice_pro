const API_BASE_URL = "http://localhost:8000/api";

export const sendAudioMessage = async (audioBlob) => {
    const formData = new FormData();
    formData.append("file", audioBlob, "recording.webm");

    try {
        const response = await fetch(`${API_BASE_URL}/chat/voice`, {
            method: "POST",
            body: formData,
        });

        if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        return await response.json();
    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
};
