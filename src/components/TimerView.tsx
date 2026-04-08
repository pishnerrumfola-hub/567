import React, { useState, useEffect } from 'react';
import { Task, Subject } from '../types';
import { ArrowLeft, Play, Pause, Star, Cloud, Sun } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface TimerViewProps {
  task: Task;
  subject?: Subject;
  onBack: (timeSpent: number) => void;
}

export const TimerView: React.FC<TimerViewProps> = ({ task, subject, onBack }) => {
  const [isTiming, setIsTiming] = useState(false);
  const [localTime, setLocalTime] = useState(task.timeSpent || 0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTiming) {
      interval = setInterval(() => {
        setLocalTime(prev => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTiming]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center h-full w-full bg-gradient-to-b from-[#e0f2fe] to-[#dcfce7] rounded-[2.5rem] p-6 relative shadow-lg border-4 border-[#bbf7d0] min-h-[600px] overflow-hidden">
      {/* Farm Decorations */}
      <div className="absolute top-10 right-10 text-yellow-400 opacity-90 animate-pulse">
        <Sun size={80} className="fill-yellow-400" />
      </div>
      <div className="absolute top-24 left-8 text-white opacity-90">
        <Cloud size={64} className="fill-white" />
      </div>
      <div className="absolute top-16 right-32 text-white opacity-70">
        <Cloud size={48} className="fill-white" />
      </div>
      
      {/* Grass bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#a7c957]/40 to-transparent pointer-events-none" />
      <div className="absolute bottom-6 left-10 text-5xl opacity-80 drop-shadow-sm">🌻</div>
      <div className="absolute bottom-10 right-16 text-6xl opacity-80 drop-shadow-sm">🌳</div>
      <div className="absolute bottom-4 right-40 text-4xl opacity-80 drop-shadow-sm">🌱</div>
      <div className="absolute bottom-8 left-32 text-3xl opacity-80 drop-shadow-sm">🚜</div>

      <button 
        onClick={() => onBack(localTime)}
        className="absolute top-6 left-6 text-[#d97706] font-black flex items-center gap-1 hover:text-[#fb8500] transition-colors z-20 bg-white/60 px-4 py-2 rounded-full backdrop-blur-sm border-2 border-[#ffe082] shadow-sm"
      >
        <ArrowLeft size={20} strokeWidth={3} /> 返回农场
      </button>

      <div className="mt-20 flex flex-col items-center z-10">
        <div className={cn("w-24 h-24 rounded-[2rem] flex items-center justify-center text-5xl shadow-md mb-4 border-4 border-white transform rotate-3", subject?.color || "bg-[#fff9e6] text-[#d97706]")}>
          {subject?.icon || '📚'}
        </div>
        <h2 className="text-3xl font-black text-[#386641] mb-2 tracking-wide drop-shadow-sm">{task.title}</h2>
        <p className="text-[#6a994e] font-bold flex items-center gap-1 text-base bg-white/70 px-5 py-1.5 rounded-full border-2 border-[#bbf7d0] shadow-sm">
          {subject?.name || '通用'} · +{task.pointsReward} <Star size={16} className="fill-[#ffb703] text-[#ffb703]" />
        </p>
      </div>

      <div className="mt-12 mb-16 relative z-10">
        <div className="w-72 h-72 bg-white rounded-full shadow-[0_10px_40px_rgba(167,201,87,0.4)] flex flex-col items-center justify-center border-[12px] border-[#f0fdf4] relative z-10">
          <span className="text-7xl font-black text-[#d97706] tracking-wider font-mono drop-shadow-sm">
            {formatTime(localTime)}
          </span>
          <span className="text-[#6a994e] font-bold mt-2 text-lg">
            {Math.floor(localTime / 60)} 分钟
          </span>
        </div>
        {/* Animated ring */}
        {isTiming && (
          <motion.div 
            className="absolute inset-[-6px] rounded-full border-[6px] border-transparent border-t-[#a7c957] border-r-[#a7c957] opacity-80 z-0"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
        )}
        {/* Inner decorative dashed ring */}
        <div className="absolute inset-[12px] rounded-full border-[4px] border-dashed border-[#ffe082] opacity-60 z-10 pointer-events-none" />
      </div>

      <button 
        onClick={() => setIsTiming(!isTiming)}
        className={cn(
          "w-24 h-24 rounded-full flex items-center justify-center text-white shadow-xl transition-all hover:scale-105 active:scale-95 z-10 border-4 border-white",
          isTiming ? "bg-[#ffb703] shadow-[#fb8500]/50" : "bg-[#a7c957] shadow-[#6a994e]/50"
        )}
      >
        {isTiming ? <Pause size={40} className="fill-white" /> : <Play size={40} className="fill-white ml-2" />}
      </button>

      <p className="mt-8 text-[#6a994e] font-bold flex items-center gap-2 z-10 bg-white/70 px-6 py-2.5 rounded-full border-2 border-[#bbf7d0] shadow-sm">
        {isTiming ? '正在辛勤耕耘中...' : '准备好开始干农活了吗？'} <span className="text-2xl">{isTiming ? '💦' : '🧑‍🌾'}</span>
      </p>
    </div>
  );
};
