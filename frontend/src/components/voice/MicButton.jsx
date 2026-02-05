import React from 'react';
import { Mic, Square } from 'lucide-react';
import { clsx } from 'clsx';

const MicButton = ({ isRecording, onStart, onStop, disabled }) => {
    return (
        <button
            onClick={isRecording ? onStop : onStart}
            disabled={disabled}
            className={clsx(
                "p-4 rounded-full transition-all duration-300 shadow-xl",
                isRecording
                    ? "bg-red-500 hover:bg-red-600 animate-pulse-slow shadow-red-500/30"
                    : "bg-primary hover:bg-indigo-600 shadow-primary/30",
                disabled && "opacity-50 cursor-not-allowed grayscale"
            )}
        >
            {isRecording ? (
                <Square className="w-8 h-8 text-white fill-current" />
            ) : (
                <Mic className="w-8 h-8 text-white" />
            )}
        </button>
    );
};

export default MicButton;
