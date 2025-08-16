
import React from 'react';

const ExplosionFlash: React.FC = () => {
  return (
    <div className="absolute inset-0 z-30 w-full h-full bg-[radial-gradient(ellipse_at_center,_rgba(255,230,150,1)_0%,_rgba(255,140,0,1)_50%,_rgba(200,80,0,1)_100%)] animate-ping opacity-75"></div>
  );
};

export default ExplosionFlash;
