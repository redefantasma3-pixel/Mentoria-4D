import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  actions?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ children, className, title, icon: Icon, actions }) => {
  return (
    <section className={`card-bg rounded-2xl shadow-lg shadow-black/20 ${className}`}>
        <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className="flex items-center">
                <Icon className="w-6 h-6 text-purple-400" />
                <h2 className="ml-3 text-lg font-bold text-white font-orbitron tracking-wider">{title}</h2>
            </div>
            {actions && <div className="flex items-center space-x-2">{actions}</div>}
        </div>
        <div className="p-4 sm:p-5">
            {children}
        </div>
    </section>
  );
};

export default Card;
