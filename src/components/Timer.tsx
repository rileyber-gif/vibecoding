import React, { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, Trophy, Users, User as UserIcon, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Competitor } from '../types';

const INITIAL_COMPETITORS: Competitor[] = [
  { id: '1', name: 'Alex', studyTime: 12450, avatar: 'https://picsum.photos/seed/alex/100' },
  { id: '2', name: 'Sarah', studyTime: 9800, avatar: 'https://picsum.photos/seed/sarah/100' },
  { id: '3', name: 'Jordan', studyTime: 15200, avatar: 'https://picsum.photos/seed/jordan/100' },
];

const MOTIVATIONAL_MESSAGES = [
  "You're doing great! Keep going.",
  "Focus is a superpower. You've got this.",
  "Every minute counts towards your success.",
  "Small steps lead to big results.",
  "Your future self will thank you for this.",
  "Stay curious, stay focused.",
  "One more session, you're almost there!"
];

export default function Timer() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [sessionType, setSessionType] = useState<'work' | 'break'>('work');
  const [totalStudyTime, setTotalStudyTime] = useState(0);
  const [competitors, setCompetitors] = useState<Competitor[]>(INITIAL_COMPETITORS);
  const [message, setMessage] = useState(MOTIVATIONAL_MESSAGES[0]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(sessionType === 'work' ? 25 * 60 : 5 * 60);
  };

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
        if (sessionType === 'work') {
          setTotalStudyTime(prev => prev + 1);
        }
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      setSessionType(prev => prev === 'work' ? 'break' : 'work');
      setTimeLeft(sessionType === 'work' ? 5 * 60 : 25 * 60);
      setMessage(MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)]);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, sessionType]);

  // Simulate competitors studying
  useEffect(() => {
    const interval = setInterval(() => {
      setCompetitors(prev => prev.map(c => ({
        ...c,
        studyTime: c.studyTime + (Math.random() > 0.7 ? 1 : 0)
      })));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const allCompetitors = [
    ...competitors,
    { id: 'user', name: 'You', studyTime: totalStudyTime, isUser: true, avatar: 'https://picsum.photos/seed/user/100' }
  ].sort((a, b) => b.studyTime - a.studyTime);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
      {/* Timer Section */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center relative overflow-hidden shadow-sm">
        <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-full border border-slate-100">
          <Zap className={cn("w-4 h-4", isActive ? "text-orange-500 animate-pulse" : "text-slate-300")} />
          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
            {sessionType === 'work' ? 'Focus Mode' : 'Rest Mode'}
          </span>
        </div>

        <div className="text-[120px] font-mono font-light tracking-tighter text-slate-800 leading-none mb-8">
          {formatTime(timeLeft)}
        </div>

        <div className="flex gap-4">
          <button
            onClick={toggleTimer}
            className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-md",
              isActive 
                ? "bg-slate-100 text-slate-600 hover:bg-slate-200" 
                : "bg-orange-500 text-white hover:bg-orange-600 shadow-orange-500/20"
            )}
          >
            {isActive ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
          </button>
          <button
            onClick={resetTimer}
            className="w-16 h-16 rounded-full bg-slate-50 text-slate-400 hover:bg-slate-100 flex items-center justify-center transition-all"
          >
            <RotateCcw size={24} />
          </button>
        </div>

        <motion.p
          key={message}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 text-slate-400 text-sm italic text-center max-w-[200px]"
        >
          "{message}"
        </motion.p>
      </div>

      {/* Competition Section */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <h2 className="font-sans font-semibold text-slate-800">Study Competition</h2>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 bg-slate-50 rounded-md border border-slate-100">
            <Users size={12} className="text-slate-400" />
            <span className="text-[10px] font-mono text-slate-400 uppercase">4 Online</span>
          </div>
        </div>

        <div className="space-y-3 flex-1 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-200">
          {allCompetitors.map((c, index) => (
            <motion.div
              layout
              key={c.id}
              className={cn(
                "flex items-center gap-4 p-3 rounded-2xl border transition-all",
                c.isUser 
                  ? "bg-orange-50 border-orange-100" 
                  : "bg-slate-50 border-slate-50"
              )}
            >
              <div className="relative">
                <img 
                  src={c.avatar} 
                  alt={c.name} 
                  className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -top-1 -left-1 w-5 h-5 bg-white border border-slate-200 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-400">
                  {index + 1}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className={cn("text-sm font-semibold", c.isUser ? "text-orange-600" : "text-slate-700")}>
                    {c.name} {c.isUser && "(You)"}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    {Math.floor(c.studyTime / 3600)}h {Math.floor((c.studyTime % 3600) / 60)}m
                  </span>
                </div>
                <div className="mt-2 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((c.studyTime / 20000) * 100, 100)}%` }}
                    className={cn("h-full rounded-full", c.isUser ? "bg-orange-500" : "bg-slate-400")}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
