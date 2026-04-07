import React, { useState } from 'react';
import { Plus, CheckCircle2, Circle, Trash2, Calendar, BookOpen, FileText, Layout } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Task, TaskType } from '../types';

const TYPE_ICONS = {
  exam: Calendar,
  homework: BookOpen,
  essay: FileText,
  other: Layout,
};

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState('');
  const [selectedType, setSelectedType] = useState<TaskType>('homework');

  const addTask = () => {
    if (!input.trim()) return;
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title: input.trim(),
      type: selectedType,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks([newTask, ...tasks]);
    setInput('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="flex flex-col h-full bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50">
        <h2 className="font-sans font-semibold text-slate-800 mb-4">Study Tasks</h2>
        <div className="flex flex-col gap-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTask()}
              placeholder="Add a new task..."
              className="flex-1 bg-white border border-slate-200 rounded-xl px-4 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
            />
            <button
              onClick={addTask}
              className="bg-orange-500 text-white p-2 rounded-xl hover:bg-orange-600 shadow-sm shadow-orange-500/20 transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>
          <div className="flex gap-2">
            {(['exam', 'homework', 'essay', 'other'] as TaskType[]).map(type => {
              const Icon = TYPE_ICONS[type];
              return (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg border text-[10px] font-mono uppercase tracking-wider transition-all",
                    selectedType === type 
                      ? "bg-slate-800 border-slate-800 text-white" 
                      : "bg-white border-slate-200 text-slate-400 hover:border-slate-300 hover:text-slate-600"
                  )}
                >
                  <Icon size={12} />
                  {type}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-3 scrollbar-thin scrollbar-thumb-slate-200">
        <AnimatePresence initial={false}>
          {tasks.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-300 space-y-2">
              <Layout size={40} strokeWidth={1} />
              <p className="text-xs font-mono uppercase tracking-widest">No tasks yet</p>
            </div>
          ) : (
            tasks.map(task => {
              const Icon = TYPE_ICONS[task.type];
              return (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className={cn(
                    "group flex items-center gap-4 p-4 rounded-2xl border transition-all shadow-sm",
                    task.completed 
                      ? "bg-slate-50 border-slate-100 opacity-60" 
                      : "bg-white border-slate-100 hover:border-orange-200"
                  )}
                >
                  <button 
                    onClick={() => toggleTask(task.id)}
                    className={cn(
                      "transition-colors",
                      task.completed ? "text-orange-500" : "text-slate-200 hover:text-slate-400"
                    )}
                  >
                    {task.completed ? <CheckCircle2 size={20} /> : <Circle size={20} />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      "text-sm font-medium truncate",
                      task.completed ? "text-slate-400 line-through" : "text-slate-700"
                    )}>
                      {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Icon size={10} className="text-slate-400" />
                      <span className="text-[9px] font-mono uppercase tracking-tighter text-slate-400">
                        {task.type}
                      </span>
                    </div>
                  </div>
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
