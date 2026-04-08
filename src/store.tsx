import React, { createContext, useContext, useState, useEffect } from 'react';
import { Subject, Task, UserState } from './types';

const DEFAULT_SUBJECTS: Subject[] = [
  { id: '1', name: '语文', icon: '📖', color: 'bg-red-100 text-red-600' },
  { id: '2', name: '数学', icon: '🔢', color: 'bg-blue-100 text-blue-600' },
  { id: '3', name: '英语', icon: '🌍', color: 'bg-purple-100 text-purple-600' },
  { id: '4', name: '美术', icon: '🎨', color: 'bg-yellow-100 text-yellow-600' },
  { id: '5', name: '编程', icon: '💻', color: 'bg-gray-100 text-gray-600' },
];

const DEFAULT_USER: UserState = {
  points: 0,
  water: 0,
  fertilizer: 0,
  plantStage: 0,
  plantProgress: 0,
  harvestCount: 0,
};

type StoreContextType = {
  subjects: Subject[];
  tasks: Task[];
  user: UserState;
  currentDate: string;
  setCurrentDate: (date: string) => void;
  addTask: (task: Omit<Task, 'id' | 'completed' | 'timeSpent'>) => void;
  toggleTask: (id: string, finalTimeSpent?: number) => void;
  deleteTask: (id: string) => void;
  updateTaskTime: (id: string, timeSpent: number) => void;
  addSubject: (subject: Omit<Subject, 'id'>) => void;
  deleteSubject: (id: string) => void;
  waterPlant: () => void;
  fertilizePlant: () => void;
  harvestPlant: () => void;
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('farm_subjects');
    return saved ? JSON.parse(saved) : DEFAULT_SUBJECTS;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('farm_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState<UserState>(() => {
    const saved = localStorage.getItem('farm_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  const [currentDate, setCurrentDate] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  });

  useEffect(() => {
    localStorage.setItem('farm_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('farm_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('farm_user', JSON.stringify(user));
  }, [user]);

  const addTask = (taskData: Omit<Task, 'id' | 'completed' | 'timeSpent'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      completed: false,
      timeSpent: 0,
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTaskTime = (id: string, timeSpent: number) => {
    setTasks(prevTasks => prevTasks.map(t => t.id === id ? { ...t, timeSpent } : t));
  };

  const toggleTask = (id: string, finalTimeSpent?: number) => {
    setTasks(prevTasks => prevTasks.map(t => {
      if (t.id === id) {
        const newCompleted = !t.completed;
        const timeToUse = finalTimeSpent !== undefined ? finalTimeSpent : (t.timeSpent || 0);
        const extraPoints = Math.floor(timeToUse / 60);
        const totalPoints = t.pointsReward + extraPoints;
        
        // Update user rewards
        setUser(prev => ({
          ...prev,
          points: prev.points + (newCompleted ? totalPoints : -totalPoints),
          water: prev.water + (newCompleted ? t.waterReward : -t.waterReward),
          fertilizer: prev.fertilizer + (newCompleted ? t.fertilizerReward : -t.fertilizerReward),
        }));
        return { ...t, completed: newCompleted, timeSpent: timeToUse };
      }
      return t;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(prevTasks => prevTasks.filter(t => t.id !== id));
  };

  const addSubject = (subjectData: Omit<Subject, 'id'>) => {
    setSubjects([...subjects, { ...subjectData, id: Date.now().toString() }]);
  };

  const deleteSubject = (id: string) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const waterPlant = () => {
    if (user.water > 0 && user.plantStage < 4) {
      setUser(prev => {
        let newProgress = prev.plantProgress + 20;
        let newStage = prev.plantStage;
        if (newProgress >= 100) {
          newProgress -= 100;
          newStage = Math.min(4, newStage + 1);
          if (newStage === 4) newProgress = 100; // Maxed out
        }
        return {
          ...prev,
          water: prev.water - 1,
          plantProgress: newProgress,
          plantStage: newStage,
        };
      });
    }
  };

  const fertilizePlant = () => {
    if (user.fertilizer > 0 && user.plantStage < 4) {
      setUser(prev => {
        let newProgress = prev.plantProgress + 50;
        let newStage = prev.plantStage;
        if (newProgress >= 100) {
          newProgress -= 100;
          newStage = Math.min(4, newStage + 1);
          if (newStage === 4) newProgress = 100; // Maxed out
        }
        return {
          ...prev,
          fertilizer: prev.fertilizer - 1,
          plantProgress: newProgress,
          plantStage: newStage,
        };
      });
    }
  };

  const harvestPlant = () => {
    if (user.plantStage === 4) {
      setUser(prev => ({
        ...prev,
        plantStage: 0,
        plantProgress: 0,
        points: prev.points + 100,
        harvestCount: prev.harvestCount + 1,
      }));
    }
  };

  return (
    <StoreContext.Provider value={{
      subjects, tasks, user, currentDate, setCurrentDate,
      addTask, toggleTask, deleteTask, updateTaskTime, addSubject, deleteSubject,
      waterPlant, fertilizePlant, harvestPlant
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
