import React, { useState } from 'react';
import { useStore } from '../store';
import { X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const QUICK_TASKS = ['背课文', '写日记', '词语听写', '阅读理解', '作文练习', '做算术', '背单词'];

export const AddTaskModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { subjects, addTask, currentDate } = useStore();
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]?.id || '');
  const [taskName, setTaskName] = useState('');

  const handleAdd = () => {
    if (!taskName.trim() || !selectedSubject) return;
    
    // Randomize rewards slightly for fun
    const waterReward = Math.floor(Math.random() * 2) + 1; // 1-2
    const fertilizerReward = Math.floor(Math.random() * 2) + 1; // 1-2
    
    addTask({
      title: taskName.trim(),
      subjectId: selectedSubject,
      date: currentDate,
      pointsReward: 10,
      waterReward,
      fertilizerReward,
    });
    
    setTaskName('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-4">
        <motion.div 
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md p-6 shadow-xl"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-green-500">+</span> 添加新农活
            </h3>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200">
              <X size={18} />
            </button>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">选择科目</label>
              <div className="flex flex-wrap gap-2">
                {subjects.map(sub => (
                  <button
                    key={sub.id}
                    onClick={() => setSelectedSubject(sub.id)}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-sm flex items-center gap-1.5 transition-all",
                      selectedSubject === sub.id 
                        ? "ring-2 ring-green-500 ring-offset-1 " + sub.color
                        : "bg-gray-50 text-gray-600 border border-gray-200"
                    )}
                  >
                    <span>{sub.icon}</span> {sub.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">快速选择</label>
              <div className="flex flex-wrap gap-2">
                {QUICK_TASKS.map(qt => (
                  <button
                    key={qt}
                    onClick={() => setTaskName(qt)}
                    className="px-3 py-1.5 rounded-md text-sm bg-green-50 text-green-700 border border-green-100 hover:bg-green-100 transition-colors"
                  >
                    {qt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">自定义任务名</label>
              <input
                type="text"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                placeholder="输入任务名称..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-50"
              />
            </div>

            <button
              onClick={handleAdd}
              disabled={!taskName.trim() || !selectedSubject}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold text-lg shadow-md disabled:opacity-50 disabled:from-gray-400 disabled:to-gray-400 mt-4"
            >
              添加任务 ✨
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
