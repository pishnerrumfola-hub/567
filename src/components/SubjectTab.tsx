import React, { useState } from 'react';
import { useStore } from '../store';
import { Trash2, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

const ICONS = ['📖', '🔢', '🌍', '🎨', '💻', '🎵', '⚽', '🔬', '📝', '🏃', '🌱', '🚜'];
const COLORS = [
  'bg-red-100 text-red-600',
  'bg-blue-100 text-blue-600',
  'bg-green-100 text-green-600',
  'bg-yellow-100 text-yellow-600',
  'bg-purple-100 text-purple-600',
  'bg-pink-100 text-pink-600',
  'bg-orange-100 text-orange-600',
  'bg-teal-100 text-teal-600'
];

export const SubjectTab = () => {
  const { subjects, addSubject, deleteSubject } = useStore();
  
  const [name, setName] = useState('');
  const [icon, setIcon] = useState(ICONS[0]);
  const [color, setColor] = useState(COLORS[0]);

  const handleAdd = () => {
    if (name.trim()) {
      addSubject({ name: name.trim(), icon, color });
      setName('');
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Subject List */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="w-1.5 h-4 bg-green-500 rounded-full"></span>
          我的作物 (科目)
        </h3>
        
        <div className="space-y-3">
          {subjects.map(sub => (
            <div key={sub.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-xl", sub.color)}>
                  {sub.icon}
                </div>
                <span className="font-medium text-gray-800">{sub.name}</span>
              </div>
              <button 
                onClick={() => deleteSubject(sub.id)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add Subject Form */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Plus size={18} className="text-green-500" />
          添加新科目
        </h3>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">科目名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如：体育、物理..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">选择图标</label>
            <div className="flex flex-wrap gap-2">
              {ICONS.map(i => (
                <button
                  key={i}
                  onClick={() => setIcon(i)}
                  className={cn(
                    "w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all",
                    icon === i ? "bg-green-100 ring-2 ring-green-500" : "bg-gray-50 hover:bg-gray-100"
                  )}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">选择颜色</label>
            <div className="flex flex-wrap gap-2">
              {COLORS.map(c => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={cn(
                    "w-8 h-8 rounded-full transition-all",
                    c.split(' ')[0], // Get the bg color class
                    color === c ? "ring-2 ring-offset-2 ring-green-500 scale-110" : ""
                  )}
                />
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="pt-4 border-t border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">预览</label>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100 w-max">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-xl", color)}>
                {icon}
              </div>
              <span className="font-medium text-gray-800">{name || '科目名称'}</span>
            </div>
          </div>

          <button
            onClick={handleAdd}
            disabled={!name.trim()}
            className="w-full py-3.5 rounded-xl bg-green-500 text-white font-bold text-lg shadow-md disabled:opacity-50 mt-4 hover:bg-green-600 transition-colors"
          >
            添加科目 ✨
          </button>
        </div>
      </div>
    </div>
  );
};
