
import React from 'react';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}

const IconButton: React.FC<IconButtonProps> = ({ icon: Icon, label, ...props }) => {
  return (
    <button
      aria-label={label}
      {...props}
      className="p-2 rounded-full text-gray-400 hover:bg-white/10 hover:text-white transition-colors duration-200"
    >
      <Icon className="w-5 h-5" />
    </button>
  );
};

export default IconButton;
