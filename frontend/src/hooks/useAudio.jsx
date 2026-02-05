import { useState, useRef, useEffect, useCallback } from 'react';

const useAudio = () => {
    const [isRecording, setIsRecording] = useState(false);
    const [audioBlob, setAudioBlob] = useState(null);
    const [permission, setPermission] = useState(false);
    const mediaRecorderRef = useRef(null);
    const chunksRef = useRef([]);

    useEffect(() => {
        // Check for permissions on mount
        navigator.mediaDevices.getUserMedia({ audio: true })
            .then(() => setPermission(true))
            .catch((err) => {
                console.error("Microphone access denied:", err);
                setPermission(false);
            });
    }, []);

    const startRecording = useCallback(async () => {
        if (!permission) return;

        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);

            mediaRecorderRef.current.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    chunksRef.current.push(event.data);
                }
            };

            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                setAudioBlob(blob);
                chunksRef.current = [];
            };

            mediaRecorderRef.current.start();
            setIsRecording(true);
            setAudioBlob(null); // Clear previous recording
        } catch (error) {
            console.error("Error starting recording:", error);
        }
    }, [permission]);

    const stopRecording = useCallback(() => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            // Stop all tracks to release microphone
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
        }
    }, [isRecording]);

    return { isRecording, startRecording, stopRecording, audioBlob, permission };
};

export default useAudio;
