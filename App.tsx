
import React, { useState, useCallback } from 'react';
import { Wheel } from './components/Wheel';
import { PointsDisplay } from './components/PointsDisplay';
import { usePoints } from './hooks/usePoints';
import type { Prize } from './types';
import { PRIZES } from './constants';

const App: React.FC = () => {
  const [points, setPoints] = usePoints();
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [currentPrize, setCurrentPrize] = useState<Prize | null>(null);

  const playSound = (soundId: string) => {
    const sound = document.getElementById(soundId) as HTMLAudioElement;
    if (sound) {
      sound.currentTime = 0;
      sound.play().catch(error => console.error(`Audio playback failed: ${error}`));
    }
  };

  const getWeightedPrize = (): Prize => {
    const totalWeight = PRIZES.reduce((sum, prize) => sum + prize.weight, 0);
    let random = Math.random() * totalWeight;
    for (const prize of PRIZES) {
      if (random < prize.weight) {
        return prize;
      }
      random -= prize.weight;
    }
    return PRIZES[PRIZES.length - 1]; // Fallback
  };

  const startSpinAnimation = useCallback(() => {
    playSound('spin-sound');
    const newPrize = getWeightedPrize();
    setCurrentPrize(newPrize);

    const prizeIndex = PRIZES.findIndex(p => p.id === newPrize.id);
    const segmentAngle = 360 / PRIZES.length;
    const prizeAngle = prizeIndex * segmentAngle + segmentAngle / 2;
    
    const randomRotations = Math.floor(Math.random() * 5) + 5; // 5 to 9 full rotations
    const newRotation = rotation + (360 * randomRotations) - prizeAngle;
    
    setRotation(newRotation);
    setIsSpinning(true);
  }, [rotation]);

  const handleSpinRequest = useCallback(() => {
    if (isSpinning) return;
    
    // Monetag Ad Integration: Show ad before spinning.
    // The spin will start after the ad is closed or if it fails to load.
    if (window.tl && window.tl.sdk && typeof window.tl.sdk.show === 'function') {
      try {
        window.tl.sdk.show({
          onClose: () => {
            console.log('Ad closed, starting spin.');
            startSpinAnimation();
          },
          onError: () => {
            console.log('Ad error, starting spin anyway.');
            startSpinAnimation();
          }
        });
      } catch (error) {
        console.error('Failed to show ad:', error);
        startSpinAnimation();
      }
    } else {
      console.log('Ad SDK not found, starting spin directly.');
      startSpinAnimation(); // Fallback for local development or if SDK fails to load
    }
  }, [isSpinning, startSpinAnimation]);

  const onTransitionEnd = () => {
    if (currentPrize && currentPrize.value > 0) {
      playSound('win-sound');
      setPoints(prevPoints => prevPoints + currentPrize.value);
    }
    setIsSpinning(false);
    setCurrentPrize(null);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-300 via-pink-300 to-red-300 text-white font-sans p-4 overflow-hidden">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 drop-shadow-lg">Spin the Cat Wheel!</h1>
        <p className="text-gray-600 mt-2">Tap the wheel to earn points!</p>
      </header>
      
      <PointsDisplay points={points} />
      
      <main className="relative flex items-center justify-center my-8">
        <Wheel 
          rotation={rotation}
          onSpinClick={handleSpinRequest}
          isSpinning={isSpinning}
          onTransitionEnd={onTransitionEnd}
          prizes={PRIZES}
        />
      </main>

      <footer className="mt-8 text-center text-gray-700 text-sm">
        <p>Built for fun in the Telegram universe.</p>
        <p>Enjoy the spin!</p>
      </footer>
    </div>
  );
};

export default App;
