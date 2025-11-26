import React, { useState, useEffect, useRef } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const KickCounter: React.FC = () => {
    const [sessions, setSessions] = useLocalStorage<any[]>('kickSessions', []);
    const [kickCount, setKickCount] = useState(0);
    const [isCounting, setIsCounting] = useState(false);
    const [startTime, setStartTime] = useState<number | null>(null);
    const [elapsedTime, setElapsedTime] = useState(0);
    
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        if (isCounting && startTime) {
            timerRef.current = window.setInterval(() => {
                setElapsedTime(Date.now() - startTime);
            }, 1000);
        } else {
            if (timerRef.current) clearInterval(timerRef.current);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [isCounting, startTime]);

    const startSession = () => {
        setIsCounting(true);
        setKickCount(0);
        setStartTime(Date.now());
        setElapsedTime(0);
    };

    const stopSession = () => {
        setIsCounting(false);
        if (timerRef.current) clearInterval(timerRef.current);
        if (kickCount > 0 && startTime) {
            const newSession = {
                date: new Date().toISOString(),
                kicks: kickCount,
                duration: elapsedTime
            };
            setSessions([newSession, ...sessions]);
        }
    };

    const handleKick = () => {
        if (!isCounting) {
            startSession();
        }
        setKickCount(prev => prev + 1);
    };
    
    const formatTime = (ms: number) => {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-teal-300">Kick Counter</h1>
            <p className="text-gray-300">Track your baby's movements. Most doctors recommend starting around 28 weeks. Tap the large button for each kick. Aim for 10 kicks in under 2 hours. Consult your doctor for specific advice.</p>

            <div className="bg-slate-800 p-6 rounded-xl shadow-md border border-slate-700 text-center">
                <div className="mb-4">
                    <p className="text-lg text-gray-400">Kicks in this session</p>
                    <p className="text-7xl font-bold text-teal-400">{kickCount}</p>
                    <p className="text-lg text-gray-400">Time Elapsed: {formatTime(elapsedTime)}</p>
                </div>
                
                <button 
                    onClick={handleKick}
                    className="w-48 h-48 bg-pink-600 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg transform active:scale-95 transition-transform mx-auto"
                >
                    Tap for Kick
                </button>
                
                {isCounting && (
                    <button onClick={stopSession} className="mt-6 bg-red-500 text-white font-semibold py-2 px-6 rounded-lg hover:bg-red-600 transition-colors">
                        End Session
                    </button>
                )}
            </div>

            <div className="bg-slate-800 p-4 rounded-xl shadow-md border border-slate-700">
                <h2 className="font-semibold text-teal-400 mb-3">Session History</h2>
                {sessions.length > 0 ? (
                    <ul className="space-y-2 max-h-60 overflow-y-auto">
                        {sessions.map((session, index) => (
                            <li key={index} className="p-3 bg-slate-700/50 rounded-lg flex justify-between items-center">
                                <div>
                                    <p className="font-medium">{new Date(session.date).toLocaleString()}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-teal-300">{session.kicks} kicks</p>
                                    <p className="text-sm text-gray-400">{formatTime(session.duration)}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm text-gray-400">No sessions recorded yet.</p>
                )}
            </div>
        </div>
    );
};

export default KickCounter;