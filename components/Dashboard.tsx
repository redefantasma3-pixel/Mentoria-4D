import React from 'react';
import Card from './ToolsLibrary'; // Repurposed ToolsLibrary as Card
import { VideoCameraIcon } from './icons/Icons';
import { MOCK_SESSION } from '../constants';

const DigitalRoom: React.FC = () => {
    const handleJoinMeet = () => {
        window.open(MOCK_SESSION.link.replace('/lookup/', '/'), '_blank');
    };

  return (
    <Card title="Sala Digital" icon={VideoCameraIcon}>
        <div className="text-center">
            <p className="text-gray-300 mb-1">Tema da Semana {MOCK_SESSION.week}:</p>
            <p className="text-white font-bold text-lg mb-4">{MOCK_SESSION.topic}</p>
            <p className="text-sm text-purple-300 mb-6">{MOCK_SESSION.date}</p>
            <button
                onClick={handleJoinMeet}
                className="w-full btn-primary-neon"
            >
                <span className="flex items-center justify-center">
                    <VideoCameraIcon className="w-5 h-5 mr-2" />
                    Entrar na Mentoria ao Vivo
                </span>
            </button>
        </div>
    </Card>
  );
};

export default DigitalRoom;
