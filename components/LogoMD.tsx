import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'lg' | 'hero';
}

const LogoMD: React.FC<LogoProps> = ({ className = '', size = 'sm' }) => {
  const sizeClasses = {
    sm: 'text-2xl',
    lg: 'text-5xl',
    hero: 'text-[8rem] md:text-[12rem] lg:text-[15rem]',
  };

  return (
    <div className={`font-display font-black tracking-tighter select-none ${sizeClasses[size]} ${className}`}>
      <span className="bg-gradient-to-r from-violet-600 to-cyan-400 bg-clip-text text-transparent filter drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]">
        MD
      </span>
    </div>
  );
};

export default LogoMD;