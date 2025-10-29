import React from 'react';
import { User } from '../types';

interface HeaderProps {
  user: User;
}

const Header: React.FC<HeaderProps> = ({ user }) => {
  return (
    <header className="p-4">
        <div className="card-bg max-w-3xl mx-auto rounded-2xl p-3 flex items-center justify-between shadow-lg shadow-purple-900/20">
            <div className="flex items-center">
                <h1 className="text-xl font-bold text-white font-orbitron">Mentoria 4D</h1>
            </div>
            <div className="flex items-center divide-x divide-white/20 bg-black/20 px-4 py-2 rounded-xl">
                 <div className="px-3 text-center">
                    <p className="font-bold text-purple-400 font-orbitron">{user.xp}</p>
                    <p className="text-xs text-gray-400">XP</p>
                </div>
                <div className="px-3 text-center">
                    <p className="font-bold text-cyan-400 font-orbitron">{user.level}</p>
                    <p className="text-xs text-gray-400">Nível</p>
                </div>
            </div>
        </div>
    </header>
  );
};

export default Header;