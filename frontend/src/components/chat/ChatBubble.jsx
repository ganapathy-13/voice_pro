import React from 'react';
import { clsx } from 'clsx';
import { User, Bot } from 'lucide-react';

// Emotion color mapping
const emotionColors = {
    happy: "bg-yellow-500/20 border-yellow-500 text-yellow-200",
    sad: "bg-blue-500/20 border-blue-500 text-blue-200",
    anxious: "bg-purple-500/20 border-purple-500 text-purple-200",
    angry: "bg-red-500/20 border-red-500 text-red-200",
    frustrated: "bg-orange-500/20 border-orange-500 text-orange-200",
    calm: "bg-teal-500/20 border-teal-500 text-teal-200",
    neutral: "bg-slate-700/50 border-slate-600 text-slate-200",
};

const ChatBubble = ({ message }) => {
    const isUser = message.role === 'user';
    const emotionStyle = !isUser && message.emotion ? emotionColors[message.emotion] || emotionColors.neutral : "";

    return (
        <div className={clsx("flex gap-4 mb-6", isUser ? "flex-row-reverse" : "flex-row")}>
            <div className={clsx(
                "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                isUser ? "bg-slate-700" : "bg-primary"
            )}>
                {isUser ? <User size={20} /> : <Bot size={20} />}
            </div>

            <div className={clsx(
                "max-w-[80%] rounded-2xl p-4 border",
                isUser
                    ? "bg-slate-800 border-slate-700 text-white rounded-tr-sm"
                    : `rounded-tl-sm ${emotionStyle}`
            )}>
                <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>

                {!isUser && message.emotion && (
                    <div className="mt-2 text-xs uppercase tracking-wider opacity-70 font-bold flex items-center gap-2">
                        <span>• {message.emotion}</span>
                        {message.confidence && <span>({Math.round(message.confidence * 100)}%)</span>}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ChatBubble;
