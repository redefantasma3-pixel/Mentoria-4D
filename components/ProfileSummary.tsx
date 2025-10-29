import React from 'react';
import { Task, User } from '../types';
import Card from './ToolsLibrary';
import { ChartPieIcon } from './icons/Icons';

interface ProgressDashboardProps {
    tasks: Task[];
    user: User;
}

const ProgressDashboard: React.FC<ProgressDashboardProps> = ({ tasks, user }) => {
  const completedTasks = tasks.filter(t => t.done).length;
  const progressPercentage = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  return (
    <Card title="Progresso Semanal" icon={ChartPieIcon}>
        <div className="flex flex-col md:flex-row items-center justify-around text-center gap-6">
             <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                    <path
                        className="text-gray-800"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                    />
                    <path
                        className="text-cyan-400"
                        strokeDasharray={`${progressPercentage}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        transform="rotate(-90 18 18)"
                    />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold font-orbitron text-white">{progressPercentage}%</span>
                    <span className="text-xs text-gray-400">Concluído</span>
                </div>
            </div>
            <div className="flex flex-row md:flex-col gap-6">
                <div className="text-center">
                    <p className="text-2xl font-bold font-orbitron text-purple-400">{user.xp}</p>
                    <p className="text-sm text-gray-400">XP Total</p>
                </div>
                 <div className="text-center">
                    <p className="text-2xl font-bold font-orbitron text-cyan-400">{completedTasks}/{tasks.length}</p>
                    <p className="text-sm text-gray-400">Tarefas</p>
                </div>
            </div>
        </div>
    </Card>
  );
};

export default ProgressDashboard;
