import React, { useState, useEffect, useRef } from 'react';
import useAudio from '../hooks/useAudio';
import MicButton from '../components/voice/MicButton';
import ChatBubble from '../components/chat/ChatBubble';
import { sendAudioMessage } from '../services/api';
import { Volume2, MoreHorizontal } from 'lucide-react';

const ChatPage = () => {
    const { isRecording, startRecording, stopRecording, audioBlob } = useAudio();
    const [messages, setMessages] = useState([
        { role: 'ai', text: "Hello. I'm listening. How are you feeling today?", emotion: 'neutral' }
    ]);
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    useEffect(scrollToBottom, [messages]);

    // Handle new recording
    useEffect(() => {
        if (audioBlob) {
            handleAudioSubmit(audioBlob);
        }
    }, [audioBlob]);

    const handleAudioSubmit = async (blob) => {
        setLoading(true);
        try {
            const data = await sendAudioMessage(blob);

            // Add User Message
            setMessages(prev => [...prev, { role: 'user', text: data.user_text }]);

            // Add AI Message
            setMessages(prev => [...prev, {
                role: 'ai',
                text: data.ai_response.response,
                emotion: data.ai_response.emotion,
                confidence: data.ai_response.confidence
            }]);

            // Play Audio
            if (data.audio_url) {
                const audio = new Audio(`http://localhost:8000${data.audio_url}`);
                audio.play();
            }

        } catch (error) {
            console.error("Submission error", error);
            setMessages(prev => [...prev, { role: 'ai', text: "I'm sorry, I couldn't hear that properly. Could you try again?", emotion: 'neutral' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-dark relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-900/20 rounded-full blur-[100px] pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-white/5 backdrop-blur-md relative z-10">
                <div>
                    <h1 className="text-xl font-bold flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        Session #42
                    </h1>
                    <p className="text-slate-400 text-xs mt-1">AI Therapist • Active</p>
                </div>
                <div className="flex gap-4">
                    <button className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition-colors">
                        <Volume2 size={20} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition-colors">
                        <MoreHorizontal size={20} />
                    </button>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-6 overflow-y-auto relative z-10 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                <div className="max-w-3xl mx-auto space-y-6">
                    {messages.map((msg, idx) => (
                        <ChatBubble key={idx} message={msg} />
                    ))}
                    {loading && (
                        <div className="flex gap-4 animate-pulse">
                            <div className="w-10 h-10 rounded-full bg-surface border border-white/10" />
                            <div className="h-12 bg-surface/50 rounded-2xl w-32 border border-white/5" />
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-white/5 bg-dark/80 backdrop-blur-xl relative z-20">
                <div className="max-w-2xl mx-auto flex flex-col items-center justify-center gap-4">
                    <div className="relative group">
                        <div className={`absolute inset-0 bg-primary rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity ${isRecording ? 'animate-pulse' : ''}`} />
                        <MicButton
                            isRecording={isRecording}
                            onStart={startRecording}
                            onStop={stopRecording}
                            disabled={loading}
                        />
                    </div>

                    <p className={`text-sm font-medium transition-all duration-300 ${isRecording ? 'text-red-400 animate-pulse' : 'text-slate-500'}`}>
                        {isRecording ? "Listening to your voice..." : loading ? "AI is thinking..." : "Tap microphone to speak"}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ChatPage;
