import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, X, Activity } from 'lucide-react';
import { connectLiveSession, decodeAudioData } from '../services/geminiService';

export const VoiceAgent: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  
  const sessionCleanupRef = useRef<(() => void) | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  
  useEffect(() => {
    // Check perm
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(() => setHasPermission(true))
      .catch(() => setHasPermission(false));

    return () => {
      if (sessionCleanupRef.current) sessionCleanupRef.current();
      if (audioContextRef.current) audioContextRef.current.close();
    };
  }, []);

  const handleToggle = async () => {
    if (isActive) {
      // Stop
      if (sessionCleanupRef.current) sessionCleanupRef.current();
      setIsActive(false);
      return;
    }

    if (!hasPermission) {
      alert("Microphone permission is required for the Voice Assistant.");
      return;
    }

    setIsConnecting(true);
    
    // Init Audio Output Context
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    nextStartTimeRef.current = audioContextRef.current.currentTime;

    try {
      const { disconnect } = await connectLiveSession(
        async (base64Audio) => {
          // Play audio
          if (!audioContextRef.current) return;
          const ctx = audioContextRef.current;
          
          const audioBuffer = await decodeAudioData(base64Audio, ctx);
          const source = ctx.createBufferSource();
          source.buffer = audioBuffer;
          source.connect(ctx.destination);
          
          const now = ctx.currentTime;
          // Schedule logic
          const startTime = Math.max(now, nextStartTimeRef.current);
          source.start(startTime);
          nextStartTimeRef.current = startTime + audioBuffer.duration;
        },
        () => {
           setIsActive(false);
        }
      );
      
      sessionCleanupRef.current = disconnect;
      setIsActive(true);
    } catch (err) {
      console.error("Failed to start voice", err);
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-40 flex flex-col items-end gap-2">
      {isActive && (
        <div className="bg-brand-dark text-brand-gold p-4 rounded-lg shadow-xl mb-2 flex items-center gap-3 animate-fade-in-up w-64 border border-brand-gold">
          <div className="relative">
             <div className="absolute inset-0 bg-brand-gold rounded-full animate-ping opacity-75"></div>
             <Activity className="relative w-6 h-6 z-10" />
          </div>
          <div>
            <p className="text-xs font-serif uppercase tracking-wider text-white mb-1">Store Assistant</p>
            <p className="text-sm font-light italic">Listening...</p>
          </div>
        </div>
      )}
      
      <button
        onClick={handleToggle}
        disabled={isConnecting}
        className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${
          isActive 
            ? 'bg-red-500 hover:bg-red-600 text-white' 
            : 'bg-brand-gold hover:bg-yellow-600 text-brand-dark'
        }`}
      >
        {isConnecting ? (
          <div className="w-6 h-6 border-2 border-brand-dark border-t-transparent rounded-full animate-spin"></div>
        ) : isActive ? (
          <X className="w-6 h-6" />
        ) : (
          <Mic className="w-6 h-6" />
        )}
      </button>
    </div>
  );
};
