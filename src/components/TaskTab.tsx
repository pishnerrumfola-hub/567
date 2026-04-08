import React, { useState } from 'react';
import { useStore } from '../store';
import { getLevelInfo } from '../lib/utils';
import { Plus, Check, Droplet, FlaskConical, Trash2, Star, Sprout, Play, Timer } from 'lucide-react';
import { AddTaskModal } from './AddTaskModal';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Task, Subject } from '../types';

const TaskItem = ({ task, subjects, toggleTask, deleteTask, onStartTimer }: {
  task: Task;
  subjects: Subject[];
  toggleTask: (id: string, time?: number) => void;
  deleteTask: (id: string) => void;
  onStartTimer: (task: Task) => void;
}) => {
  const localTime = task.timeSpent || 0;

  const handleComplete = () => {
    toggleTask(task.id, localTime);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const extraPoints = Math.floor(localTime / 60);
  const subject = subjects.find(s => s.id === task.subjectId);

  return (
    <motion.div 
      layout
      className={cn(
        "bg-white rounded-2xl p-4 shadow-sm border-2 transition-all flex items-center gap-3 hover:shadow-md",
        task.completed ? "border-[#a7c957] bg-[#f0fdf4]" : "border-[#ffe082]"
      )}
    >
      <button 
        onClick={handleComplete}
        className={cn(
          "w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors shadow-inner",
          task.completed ? "bg-[#a7c957] border-[#a7c957] text-white" : "bg-gray-50 border-gray-300 text-transparent hover:border-[#ffb703]"
        )}
      >
        <Check size={16} strokeWidth={4} />
      </button>
      
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          {subject && (
            <span className={cn("text-xs px-2 py-0.5 rounded-md flex items-center gap-1", subject.color)}>
              <span>{subject.icon}</span> {subject.name}
            </span>
          )}
          <span className={cn("font-medium", task.completed ? "text-gray-400 line-through" : "text-gray-800")}>
            {task.title}
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Star size={12} className="text-yellow-500" /> 
            +{task.pointsReward}
            {extraPoints > 0 && <span className="text-orange-500 font-medium">(+{extraPoints} 计时)</span>}
          </span>
          <span className="flex items-center gap-1"><Droplet size={12} className="text-blue-400" /> +{task.waterReward}</span>
          <span className="flex items-center gap-1"><FlaskConical size={12} className="text-purple-400" /> +{task.fertilizerReward}</span>
        </div>
      </div>

      {!task.completed && (
        <div className="flex flex-col items-center gap-1 ml-2">
          <div 
            onClick={() => onStartTimer(task)}
            className={cn(
              "relative flex items-center justify-center w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-105 shadow-sm border-2 bg-[#f0fdf4] border-[#bbf7d0]"
            )}
          >
            <svg className="w-10 h-10 transform -rotate-90">
              <circle 
                cx="20" cy="20" r="16" 
                stroke="currentColor" 
                strokeWidth="4" 
                fill="transparent" 
                className="text-[#dcfce7]" 
              />
              <circle 
                cx="20" cy="20" r="16" 
                stroke="currentColor" 
                strokeWidth="4" 
                fill="transparent" 
                strokeDasharray={100.53} 
                strokeDashoffset={100.53 - ((localTime % 60) / 60) * 100.53} 
                className="text-[#22c55e]" 
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <Play size={16} className="text-[#16a34a] ml-0.5 fill-[#16a34a]" />
            </div>
          </div>
          <span className="text-[10px] font-mono font-bold text-gray-500 bg-gray-100 px-1.5 rounded-md">
            {formatTime(localTime)}
          </span>
        </div>
      )}
      {task.completed && localTime > 0 && (
        <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">
          <Timer size={12} className="text-gray-400" />
          <span className="text-xs font-mono text-gray-400">{formatTime(localTime)}</span>
        </div>
      )}

      <button 
        onClick={() => deleteTask(task.id)}
        className="text-gray-300 hover:text-red-500 transition-colors p-2"
      >
        <Trash2 size={18} />
      </button>
    </motion.div>
  );
};

export const TaskTab = ({ onStartTimer }: { onStartTimer: (task: Task) => void }) => {
  const { tasks, user, currentDate, subjects, toggleTask, deleteTask } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const todayTasks = tasks.filter(t => t.date === currentDate);
  const completedCount = todayTasks.filter(t => t.completed).length;
  const levelInfo = getLevelInfo(user.points);
  const progressPercent = ((user.points - levelInfo.min) / (levelInfo.next - levelInfo.min)) * 100;

  const dateObj = new Date(currentDate);
  const dateString = `${dateObj.getMonth() + 1}月${dateObj.getDate()}日`;
  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const dayString = weekDays[dateObj.getDay()];

  return (
    <div className="space-y-6 pb-20">
      {/* Level Card */}
      <div className="bg-gradient-to-br from-[#a7c957] to-[#6a994e] rounded-[2rem] p-6 text-white shadow-lg relative overflow-hidden border-4 border-[#386641]">
        <div className="absolute -right-4 -top-4 opacity-20 transform rotate-12">
          <Sprout size={120} />
        </div>
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[#f2e8cf] text-sm font-bold mb-1 drop-shadow-sm">当前称号</p>
              <h2 className="text-3xl font-black flex items-center gap-2 drop-shadow-md">
                {levelInfo.title} <span className="text-2xl">🧑‍🌾</span>
              </h2>
            </div>
            <div className="text-right">
              <p className="text-[#f2e8cf] text-sm font-bold mb-1 drop-shadow-sm">总经验</p>
              <p className="text-3xl font-black flex items-center gap-1 justify-end drop-shadow-md">
                <Star size={24} className="fill-[#ffb703] text-[#ffb703]" /> {user.points}
              </p>
            </div>
          </div>
          <div className="h-4 bg-black/30 rounded-full overflow-hidden mb-2 shadow-inner border border-black/10">
            <motion.div 
              className="h-full bg-gradient-to-r from-[#ffb703] to-[#fb8500] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, progressPercent)}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <p className="text-xs font-bold text-[#f2e8cf] drop-shadow-sm">
            {user.points >= levelInfo.next ? '已满级！' : `再得 ${levelInfo.next - user.points} 经验升级 ➔`}
          </p>
        </div>
      </div>

      {/* Progress Card */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border-4 border-[#ffe082] flex justify-between items-center">
        <div>
          <h3 className="text-xl font-black text-[#d97706] mb-1">今日进度</h3>
          <p className="text-sm font-bold text-gray-500">{dateString} {dayString}</p>
        </div>
        <div className="text-right">
          <p className="text-4xl font-black text-[#a7c957]">
            {completedCount}<span className="text-xl text-gray-300 font-bold">/{todayTasks.length}</span>
          </p>
          <p className="text-xs font-bold text-gray-400">完成任务</p>
        </div>
      </div>

      {/* Task List */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-green-500 rounded-full"></span>
            待完成 ({todayTasks.length - completedCount})
          </h3>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-green-500 text-white px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1 hover:bg-green-600 transition-colors"
          >
            <Plus size={16} /> 添加任务
          </button>
        </div>

        {todayTasks.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <p className="text-gray-500">今天还没有农活，快去添加吧！</p>
          </div>
        ) : (
          <div className="space-y-3">
            {todayTasks.map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                subjects={subjects} 
                toggleTask={toggleTask} 
                deleteTask={deleteTask} 
                onStartTimer={onStartTimer} 
              />
            ))}
          </div>
        )}
      </div>

      <AddTaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

