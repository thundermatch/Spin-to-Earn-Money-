
import React from 'react';
import type { Prize } from '../types';

interface WheelProps {
  rotation: number;
  onSpinClick: () => void;
  isSpinning: boolean;
  onTransitionEnd: () => void;
  prizes: Prize[];
}

// Helper to calculate SVG path for a pie slice
const getPathForSlice = (index: number, totalSlices: number, radius: number): string => {
    const angle = 360 / totalSlices;
    const startAngle = index * angle;
    const endAngle = startAngle + angle;
    
    const toRadians = (a: number) => (a * Math.PI) / 180;
    const x1 = radius + radius * Math.cos(toRadians(startAngle));
    const y1 = radius + radius * Math.sin(toRadians(startAngle));
    const x2 = radius + radius * Math.cos(toRadians(endAngle));
    const y2 = radius + radius * Math.sin(toRadians(endAngle));
    
    const largeArcFlag = angle <= 180 ? 0 : 1;
    
    return `M${radius},${radius} L${x1},${y1} A${radius},${radius} 0 ${largeArcFlag} 1 ${x2},${y2} Z`;
};


export const Wheel: React.FC<WheelProps> = ({ rotation, onSpinClick, isSpinning, onTransitionEnd, prizes }) => {
  const size = 320;
  const radius = size / 2;
  const totalSlices = prizes.length;

  return (
    <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px]">
      {/* Pointer */}
      <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 z-10" style={{ filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.5))' }}>
        <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[30px] border-t-red-500"></div>
      </div>
      
      {/* Wheel container */}
      <div 
        className={`w-full h-full rounded-full shadow-2xl transition-transform duration-[5000ms] ease-out-cubic ${isSpinning ? '' : 'cursor-pointer'} hover:scale-105 active:scale-100 transform`}
        style={{ transform: `rotate(${rotation}deg)` }}
        onClick={!isSpinning ? onSpinClick : undefined}
        onTransitionEnd={onTransitionEnd}
      >
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full transform -rotate-90">
            <g>
            {prizes.map((prize, i) => {
              const textAngle = i * (360 / totalSlices) + (360 / totalSlices) / 2;
              const textX = radius + (radius * 0.7) * Math.cos(textAngle * Math.PI / 180);
              const textY = radius + (radius * 0.7) * Math.sin(textAngle * Math.PI / 180);
              return (
                <g key={prize.id}>
                    <path d={getPathForSlice(i, totalSlices, radius)} fill={prize.color} stroke="#fff" strokeWidth="2" />
                    <text 
                        x={textX} 
                        y={textY}
                        dy=".3em"
                        textAnchor="middle"
                        fill="white"
                        fontSize="24"
                        fontWeight="bold"
                        transform={`rotate(${textAngle + 90}, ${textX}, ${textY})`}
                        style={{textShadow: '1px 1px 2px rgba(0,0,0,0.5)'}}
                    >
                        {prize.label}
                    </text>
                </g>
              );
            })}
          </g>
        </svg>

        {/* Center cat image */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90px] h-[90px] md:w-[120px] md:h-[120px] bg-white rounded-full flex items-center justify-center shadow-inner">
          <img src={`https://cataas.com/cat/cute/sq?${Date.now()}`} alt="Cute Cat" className="w-[80px] h-[80px] md:w-[110px] md:h-[110px] rounded-full object-cover" />
        </div>
      </div>
    </div>
  );
};
