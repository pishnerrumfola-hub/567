import React from 'react';
import { useStore } from '../store';
import { Droplet, FlaskConical, Star } from 'lucide-react';
import { motion } from 'motion/react';

const PLANT_STAGES = ['🌰', '🌱', '🌿', '🌳', '🍎'];
const STAGE_NAMES = ['种子', '幼苗', '成长', '茂盛', '成熟'];

export const FarmTab = () => {
  const { user, waterPlant, fertilizePlant, harvestPlant } = useStore();

  return (
    <div className="space-y-6 pb-20">
      {/* Resource Bar */}
      <div className="flex gap-4">
        <div className="flex-1 bg-white rounded-3xl p-4 shadow-sm border-2 border-blue-100 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 shadow-inner">
            <Droplet size={28} className="fill-blue-400" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold">水滴</p>
            <p className="text-2xl font-black text-gray-800">{user.water}</p>
          </div>
        </div>
        <div className="flex-1 bg-white rounded-3xl p-4 shadow-sm border-2 border-purple-100 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-500 shadow-inner">
            <FlaskConical size={28} className="fill-purple-400" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold">肥料</p>
            <p className="text-2xl font-black text-gray-800">{user.fertilizer}</p>
          </div>
        </div>
      </div>

      {/* Farm Area */}
      <div className="bg-[#7bc04b] rounded-[2rem] p-6 shadow-inner border-8 border-[#5a8f35] relative overflow-hidden min-h-[420px] flex flex-col items-center justify-end">
        {/* Sky Background */}
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-[#87CEEB] to-[#E0F6FF] z-0"></div>
        
        {/* Sun & Clouds */}
        <div className="absolute top-4 right-6 text-6xl opacity-90 animate-pulse z-0 drop-shadow-md">☀️</div>
        <motion.div 
          animate={{ x: [0, 30, 0] }} 
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-8 left-4 text-5xl opacity-90 z-0 drop-shadow-sm"
        >☁️</motion.div>
        <motion.div 
          animate={{ x: [0, -20, 0] }} 
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-24 text-4xl opacity-80 z-0 drop-shadow-sm"
        >☁️</motion.div>

        {/* Fence */}
        <div className="absolute top-[45%] left-0 right-0 flex justify-around z-0 opacity-90">
           {[1,2,3,4,5,6,7].map(i => (
             <div key={i} className="w-6 h-14 bg-[#d4a373] border-2 border-[#bc6c25] rounded-t-full relative shadow-sm">
               <div className="absolute top-4 -left-4 w-14 h-3 bg-[#d4a373] border-y-2 border-[#bc6c25]"></div>
             </div>
           ))}
        </div>

        {/* Farm Sign */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10">
          <div className="bg-[#bc6c25] border-4 border-[#8b5a2b] px-6 py-2 rounded-xl shadow-lg transform -rotate-3">
            <p className="text-white font-black text-xl tracking-widest drop-shadow-md">我的农场</p>
          </div>
          <div className="w-3 h-10 bg-[#8b5a2b] mx-auto -mt-2 rounded-b-sm shadow-md"></div>
        </div>

        {/* Plant Status Bubble */}
        <div className="absolute top-32 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-5 py-2 rounded-full shadow-lg z-20 border-4 border-[#ffb703] transform hover:scale-105 transition-transform">
          <p className="text-sm font-black text-[#d97706]">
            {STAGE_NAMES[user.plantStage]}
          </p>
        </div>

        {/* The Plant */}
        <motion.div 
          key={user.plantStage}
          initial={{ scale: 0.5, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          whileHover={{ scale: 1.1, rotate: [-5, 5, -5, 0] }}
          className="text-[140px] leading-none z-20 drop-shadow-2xl mb-4 relative cursor-pointer"
        >
          {PLANT_STAGES[user.plantStage]}
        </motion.div>

        {/* Dirt Plot (QQ Farm style) */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-64 h-28 bg-[#6b4423] rounded-[50%] border-4 border-[#4a2e15] shadow-[inset_0_6px_16px_rgba(0,0,0,0.5)] z-10 flex items-center justify-center">
           {/* Inner dirt texture rings */}
           <div className="w-48 h-16 border-4 border-[#5a381c] rounded-[50%] opacity-60"></div>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-xs bg-white/90 backdrop-blur-md rounded-full h-6 p-1.5 shadow-lg z-20 mb-2 border-4 border-[#5a8f35] relative mt-6">
          <div className="h-full bg-gradient-to-r from-[#a7c957] to-[#38b000] rounded-full relative overflow-hidden transition-all duration-500" style={{ width: `${user.plantProgress}%` }}>
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/30 rounded-t-full"></div>
          </div>
          <p className="absolute inset-0 flex items-center justify-center text-[11px] font-black text-gray-800 drop-shadow-sm z-30">
            生长进度: {user.plantProgress}%
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-[#fff9e6] rounded-[2rem] p-6 shadow-sm border-4 border-[#ffe082]">
        <h3 className="font-black text-[#d97706] mb-5 text-center flex items-center justify-center gap-2 text-xl">
          <span className="text-2xl">🛠️</span> 农场工具
        </h3>
        
        {user.plantStage === 4 ? (
          <button 
            onClick={harvestPlant}
            className="w-full py-5 rounded-2xl bg-gradient-to-b from-[#ffb703] to-[#fb8500] text-white font-black text-2xl shadow-[0_8px_0_#d97706] hover:translate-y-1 hover:shadow-[0_4px_0_#d97706] active:translate-y-2 active:shadow-none transition-all flex items-center justify-center gap-3 border-4 border-[#ffb703]"
          >
            <span className="text-4xl">🧺</span> 丰收 (+100经验)
          </button>
        ) : (
          <div className="flex gap-4">
            <button 
              onClick={waterPlant}
              disabled={user.water <= 0}
              className="flex-1 py-4 rounded-2xl bg-gradient-to-b from-[#4cc9f0] to-[#4361ee] text-white font-black shadow-[0_8px_0_#3a0ca3] hover:translate-y-1 hover:shadow-[0_4px_0_#3a0ca3] active:translate-y-2 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-[0_8px_0_#3a0ca3] flex flex-col items-center justify-center gap-2 transition-all border-4 border-[#4cc9f0]"
            >
              <div className="bg-white/20 p-3 rounded-full mb-1 shadow-inner">
                <Droplet size={32} className="fill-white" />
              </div>
              <span className="text-xl">浇水</span>
              <span className="text-xs bg-black/20 px-3 py-1 rounded-full shadow-inner">消耗 1 💧</span>
            </button>
            <button 
              onClick={fertilizePlant}
              disabled={user.fertilizer <= 0}
              className="flex-1 py-4 rounded-2xl bg-gradient-to-b from-[#f72585] to-[#b5179e] text-white font-black shadow-[0_8px_0_#7209b7] hover:translate-y-1 hover:shadow-[0_4px_0_#7209b7] active:translate-y-2 active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-[0_8px_0_#7209b7] flex flex-col items-center justify-center gap-2 transition-all border-4 border-[#f72585]"
            >
              <div className="bg-white/20 p-3 rounded-full mb-1 shadow-inner">
                <FlaskConical size={32} className="fill-white" />
              </div>
              <span className="text-xl">施肥</span>
              <span className="text-xs bg-black/20 px-3 py-1 rounded-full shadow-inner">消耗 1 🧪</span>
            </button>
          </div>
        )}
      </div>
      
      {/* Harvest Stats */}
      {user.harvestCount > 0 && (
        <div className="text-center text-sm font-bold text-gray-500 bg-white py-3 px-6 rounded-full shadow-sm inline-block mx-auto w-full border-2 border-gray-100">
          你已经成功收获了 <span className="text-xl text-orange-500 mx-1">{user.harvestCount}</span> 次作物！
        </div>
      )}
    </div>
  );
};
