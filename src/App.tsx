import React from 'react';
import { motion } from 'motion/react';
import Timer from './components/Timer';
import AIAssistant from './components/AIAssistant';
import TaskList from './components/TaskList';
import MusicPlayer from './components/MusicPlayer';
import { Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900 font-sans selection:bg-orange-500/10 overflow-hidden relative">
      {/* Soft Background Accents */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto h-screen p-6 flex flex-col gap-6">
        {/* Header */}
        <header className="flex items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
              <Sparkles className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">StudyFlow AI</h1>
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-400">Focus • Learn • Excel</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Current Session</span>
              <span className="text-sm font-semibold text-slate-700">Finals Preparation</span>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs font-semibold text-slate-800">Riley B.</p>
                <p className="text-[10px] text-slate-400">Level 12 Scholar</p>
              </div>
              <img 
                src="https://picsum.photos/seed/riley/100" 
                alt="Profile" 
                className="w-10 h-10 rounded-full border border-slate-200 shadow-sm"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </header>

        {/* Main Grid */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
          {/* Left Column: Tasks & Music */}
          <div className="lg:col-span-3 flex flex-col gap-6 min-h-0">
            <div className="flex-1 min-h-0">
              <TaskList />
            </div>
            <MusicPlayer />
          </div>

          {/* Middle Column: Timer & Competition */}
          <div className="lg:col-span-6 flex flex-col gap-6 min-h-0">
            <div className="flex-1 min-h-0">
              <Timer />
            </div>
          </div>

          {/* Right Column: AI Assistant */}
          <div className="lg:col-span-3 flex flex-col min-h-0">
            <AIAssistant />
          </div>
        </main>

        {/* Footer / Status Bar */}
        <footer className="flex items-center justify-between px-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-slate-400">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              System Online
            </span>
            <span>•</span>
            <span>AI Model: Gemini 3 Flash</span>
          </div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-slate-300">
            © 2026 StudyFlow AI • Designed for Excellence
          </div>
        </footer>
      </div>
    </div>
  );
}
