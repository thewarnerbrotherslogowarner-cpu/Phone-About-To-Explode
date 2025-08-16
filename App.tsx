import React, { useState, useEffect, useRef } from 'react';
import { GameState } from './types';
import PhoneScreen from './components/PhoneScreen';
import ExplosionFlash from './components/ExplosionFlash';
import SmokeScreen from './components/SmokeScreen';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Countdown);
  const [countdown, setCountdown] = useState(11);

  const tickAudioRef = useRef<HTMLAudioElement>(null);
  const explosionAudioRef = useRef<HTMLAudioElement>(null);
  const screamAudioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (gameState === GameState.Countdown) {
      tickAudioRef.current?.play();
    } else {
      if (tickAudioRef.current) {
        tickAudioRef.current.pause();
        tickAudioRef.current.currentTime = 0;
      }
    }
  }, [gameState]);

  useEffect(() => {
    if (gameState !== GameState.Countdown) return;

    if (countdown <= 0) {
      if(explosionAudioRef.current) {
        explosionAudioRef.current.play();
      }
      setGameState(GameState.Exploded);
      
      setTimeout(() => {
        setGameState(GameState.Smoke);
        if (screamAudioRef.current) {
          screamAudioRef.current.play();
        }
      }, 200); // Flash duration

      setTimeout(() => {
        setGameState(GameState.End);
      }, 5000); // Smoke duration
      return;
    }

    const timerId = setInterval(() => {
      setCountdown(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [countdown, gameState]);

  const renderGameState = () => {
    switch (gameState) {
      case GameState.Countdown:
        return <PhoneScreen countdown={countdown} />;
      case GameState.Exploded:
        return <ExplosionFlash />;
      case GameState.Smoke:
        return <SmokeScreen />;
      case GameState.End:
        return (
           <div className="flex flex-col items-center justify-center h-full text-white bg-black bg-opacity-70">
            <h2 className="text-4xl mb-4">It's Over</h2>
            <button
              onClick={() => {
                setCountdown(11);
                setGameState(GameState.Countdown);
              }}
              className="px-6 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Restart
            </button>
           </div>
        );
      default:
        return <PhoneScreen countdown={11} />;
    }
  };

  return (
    <main className="bg-gray-800 w-screen h-screen flex items-center justify-center font-sans overflow-hidden">
      <div className="relative w-full h-full flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/woodgrain/1920/1080')" }}>
        
        <div className="relative w-full h-full flex items-center justify-center">
            {renderGameState()}
        </div>
        
        <div className="absolute bottom-4 right-4 text-white text-lg bg-black bg-opacity-50 px-3 py-1 rounded">
          TikTok @StinkyTurtle2
        </div>

        {/* Preload audio files */}
        <audio ref={tickAudioRef} src="https://cdn.pixabay.com/download/audio/2022/08/23/audio_82c6112d1d.mp3?filename=bomb-tick-3-113591.mp3" preload="auto"></audio>
        <audio ref={explosionAudioRef} src="https://cdn.pixabay.com/download/audio/2021/08/04/audio_c6ccf3484f.mp3?filename=explosion-6055.mp3" preload="auto"></audio>
        <audio ref={screamAudioRef} src="https://cdn.pixabay.com/download/audio/2022/03/24/audio_10852e9275.mp3?filename=goofy-yell-1-8 goofy yell.mp3" preload="auto"></audio>
      </div>
    </main>
  );
};

export default App;
