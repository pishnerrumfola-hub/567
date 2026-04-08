import React, { useState } from 'react';
import { useStore } from '../store';
import { ChevronLeft, ChevronRight, CheckSquare, Star, Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '../lib/utils';

export const CalendarTab = () => {
  const { tasks, user } = useStore();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  const getDayStatus = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayTasks = tasks.filter(t => t.date === dateStr);
    
    if (dayTasks.length === 0) return 'none';
    
    const completedCount = dayTasks.filter(t => t.completed).length;
    if (completedCount === 0) return 'pending';
    if (completedCount === dayTasks.length) return 'completed';
    return 'partial';
  };

  // Stats for current month
  const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;
  const monthTasks = tasks.filter(t => t.date.startsWith(monthPrefix));
  const completedMonthTasks = monthTasks.filter(t => t.completed);
  
  // Unique days studied this month
  const studyDays = new Set(completedMonthTasks.map(t => t.date)).size;
  const pointsEarned = completedMonthTasks.reduce((acc, t) => acc + t.pointsReward, 0);

  return (
    <div className="space-y-6 pb-20">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <button onClick={prevMonth} className="p-2 bg-gray-50 rounded-full text-gray-600 hover:bg-gray-100">
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-lg font-bold text-gray-800">
            {year}年{month + 1}月
          </h2>
          <button onClick={nextMonth} className="p-2 bg-gray-50 rounded-full text-gray-600 hover:bg-gray-100">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Weekdays */}
        <div className="grid grid-cols-7 gap-1 mb-4 text-center">
          {['日', '一', '二', '三', '四', '五', '六'].map(day => (
            <div key={day} className="text-xs font-medium text-gray-400 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-y-4 gap-x-1">
          {blanks.map(b => (
            <div key={`blank-${b}`} className="h-10"></div>
          ))}
          {days.map(day => {
            const status = getDayStatus(day);
            const isToday = new Date().getDate() === day && new Date().getMonth() === month && new Date().getFullYear() === year;
            
            return (
              <div key={day} className="flex flex-col items-center">
                <div className={cn(
                  "w-8 h-8 flex items-center justify-center rounded-xl text-sm font-medium transition-colors",
                  isToday ? "bg-green-100 text-green-700" : "text-gray-700",
                )}>
                  {day}
                </div>
                <div className="h-2 mt-1 flex justify-center">
                  {status === 'completed' && <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>}
                  {status === 'partial' && <div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div>}
                  {status === 'pending' && <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex justify-center gap-4 mt-6 pt-6 border-t border-gray-50 text-xs text-gray-500">
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-green-500"></div> 全部完成</div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-yellow-400"></div> 部分完成</div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-gray-300"></div> 有任务</div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <div className="w-10 h-10 mx-auto bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-2">
            <CheckSquare size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-800">{completedMonthTasks.length}</p>
          <p className="text-xs text-gray-500 mt-1">本月完成</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <div className="w-10 h-10 mx-auto bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center mb-2">
            <Star size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-800">{pointsEarned}</p>
          <p className="text-xs text-gray-500 mt-1">本月经验</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <div className="w-10 h-10 mx-auto bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-2">
            <CalendarIcon size={20} />
          </div>
          <p className="text-2xl font-bold text-gray-800">{studyDays}</p>
          <p className="text-xs text-gray-500 mt-1">劳作天数</p>
        </div>
      </div>
    </div>
  );
};
