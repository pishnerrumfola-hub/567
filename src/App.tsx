/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { StoreProvider, useStore } from './store';
import { TaskTab } from './components/TaskTab';
import { FarmTab } from './components/FarmTab';
import { CalendarTab } from './components/CalendarTab';
import { SubjectTab } from './components/SubjectTab';
import { TimerView } from './components/TimerView';
import { BookOpen, Calendar, Sprout, Settings, Star, MessageCircle } from 'lucide-react';
import { cn } from './lib/utils';
import { Task } from './types';

const MainApp = () => {
  const [activeTab, setActiveTab] = useState('tasks');
  const [activeTimerTask, setActiveTimerTask] = useState<Task | null>(null);
  const { subjects, updateTaskTime } = useStore();

  if (activeTimerTask) {
    const subject = subjects.find(s => s.id === activeTimerTask.subjectId);
    return (
      <div className="min-h-screen bg-[#e0f2fe] font-sans text-gray-800 flex flex-col selection:bg-green-200">
        <main className="flex-1 flex flex-col p-4 md:p-6">
          <TimerView 
            task={activeTimerTask} 
            subject={subject} 
            onBack={(timeSpent) => {
              updateTaskTime(activeTimerTask.id, timeSpent);
              setActiveTimerTask(null);
            }} 
          />
        </main>
        {/* Footer */}
        <div className="pb-8 pt-2 flex justify-center mt-auto bg-transparent">
          <div className="bg-white/80 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-sm border-2 border-green-200 flex items-center gap-2 text-sm text-gray-500">
            <MessageCircle size={16} className="text-green-500" />
            <span>想要加入西西AI高效育儿群 加微信 <span className="font-black text-green-600">LMXD56</span></span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f0fdf4] font-sans text-gray-800 flex flex-col selection:bg-green-200">
      {/* Header */}
      <header className="bg-[#fff9e6] pt-12 pb-4 px-6 shadow-sm sticky top-0 z-40 border-b-4 border-[#ffe082]">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-black text-[#d97706] flex items-center gap-2 drop-shadow-sm">
            <span className="text-3xl">🌻</span> 开心农场学习机
          </h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-2 scrollbar-hide px-0.5">
          <button
            onClick={() => setActiveTab('tasks')}
            className={cn(
              "flex-1 min-w-0 py-2 sm:py-2.5 px-1 sm:px-4 rounded-xl sm:rounded-2xl text-[11px] sm:text-sm font-bold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all border-2",
              activeTab === 'tasks' ? "bg-[#ffb703] text-white border-[#fb8500] shadow-[0_3px_0_#fb8500] sm:shadow-[0_4px_0_#fb8500] -translate-y-0.5 sm:-translate-y-1" : "bg-white text-[#d97706] border-[#ffe082] hover:bg-[#fff3c4] shadow-sm"
            )}
          >
            <BookOpen size={14} className="sm:w-4 sm:h-4" /> <span className="whitespace-nowrap">农场任务</span>
          </button>
          <button
            onClick={() => setActiveTab('farm')}
            className={cn(
              "flex-1 min-w-0 py-2 sm:py-2.5 px-1 sm:px-4 rounded-xl sm:rounded-2xl text-[11px] sm:text-sm font-bold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all border-2",
              activeTab === 'farm' ? "bg-[#ffb703] text-white border-[#fb8500] shadow-[0_3px_0_#fb8500] sm:shadow-[0_4px_0_#fb8500] -translate-y-0.5 sm:-translate-y-1" : "bg-white text-[#d97706] border-[#ffe082] hover:bg-[#fff3c4] shadow-sm"
            )}
          >
            <Sprout size={14} className="sm:w-4 sm:h-4" /> <span className="whitespace-nowrap">我的农场</span>
          </button>
          <button
            onClick={() => setActiveTab('calendar')}
            className={cn(
              "flex-1 min-w-0 py-2 sm:py-2.5 px-1 sm:px-4 rounded-xl sm:rounded-2xl text-[11px] sm:text-sm font-bold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all border-2",
              activeTab === 'calendar' ? "bg-[#ffb703] text-white border-[#fb8500] shadow-[0_3px_0_#fb8500] sm:shadow-[0_4px_0_#fb8500] -translate-y-0.5 sm:-translate-y-1" : "bg-white text-[#d97706] border-[#ffe082] hover:bg-[#fff3c4] shadow-sm"
            )}
          >
            <Calendar size={14} className="sm:w-4 sm:h-4" /> <span className="whitespace-nowrap">农场日历</span>
          </button>
          <button
            onClick={() => setActiveTab('subjects')}
            className={cn(
              "flex-1 min-w-0 py-2 sm:py-2.5 px-1 sm:px-4 rounded-xl sm:rounded-2xl text-[11px] sm:text-sm font-bold flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all border-2",
              activeTab === 'subjects' ? "bg-[#ffb703] text-white border-[#fb8500] shadow-[0_3px_0_#fb8500] sm:shadow-[0_4px_0_#fb8500] -translate-y-0.5 sm:-translate-y-1" : "bg-white text-[#d97706] border-[#ffe082] hover:bg-[#fff3c4] shadow-sm"
            )}
          >
            <Settings size={14} className="sm:w-4 sm:h-4" /> <span className="whitespace-nowrap">管理作物</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 flex-1">
        {activeTab === 'tasks' && <TaskTab onStartTimer={setActiveTimerTask} />}
        {activeTab === 'farm' && <FarmTab />}
        {activeTab === 'calendar' && <CalendarTab />}
        {activeTab === 'subjects' && <SubjectTab />}
      </main>

      {/* Footer */}
      <div className="pb-8 pt-4 flex justify-center mt-auto">
        <div className="bg-white/80 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-sm border-2 border-green-100 flex items-center gap-2 text-sm text-gray-500">
          <MessageCircle size={16} className="text-green-500" />
          <span>想要加入西西AI高效育儿群 加微信 <span className="font-black text-green-600">LMXD56</span></span>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainApp />
    </StoreProvider>
  );
}

