
import React from 'react';

const SmokeParticle: React.FC<{ animationDelay: string; position: string; size: string }> = ({ animationDelay, position, size }) => {
  const style: React.CSSProperties = {
    animation: `puff 6s ease-out infinite ${animationDelay}`,
    WebkitMaskImage: 'radial-gradient(circle, black 50%, transparent 100%)',
    maskImage: 'radial-gradient(circle, black 50%, transparent 100%)',
  };

  return (
    <div
      className={`absolute ${position} ${size} bg-gray-500 rounded-full opacity-0 filter blur-2xl`}
      style={style}
    >
        {/* The keyframes are injected via a style tag because Tailwind CDN doesn't support config extension */}
        <style>
        {`
          @keyframes puff {
            0% { transform: scale(0.8); opacity: 0; }
            50% { transform: scale(1.2); opacity: 0.4; }
            100% { transform: scale(1.6) translate(50px, -50px); opacity: 0; }
          }
        `}
        </style>
    </div>
  );
};

const SmokeScreen: React.FC = () => {
  const particles = [
    { delay: '0s', pos: 'top-1/4 left-1/4', size: 'w-64 h-64' },
    { delay: '1s', pos: 'top-1/2 left-1/2', size: 'w-96 h-96' },
    { delay: '0.5s', pos: 'bottom-0 right-1/4', size: 'w-80 h-80' },
    { delay: '2s', pos: 'top-1/3 right-1/3', size: 'w-72 h-72' },
    { delay: '1.5s', pos: 'bottom-1/4 left-0', size: 'w-96 h-96' },
    { delay: '2.5s', pos: 'top-0 left-1/2', size: 'w-64 h-64' },
    { delay: '3s', pos: 'bottom-1/2 right-0', size: 'w-80 h-80' },
  ];

  return (
    <div className="absolute inset-0 z-20 w-full h-full overflow-hidden bg-black bg-opacity-30">
      {particles.map((p, i) => (
        <SmokeParticle key={i} animationDelay={p.delay} position={p.pos} size={p.size} />
      ))}
    </div>
  );
};

export default SmokeScreen;
