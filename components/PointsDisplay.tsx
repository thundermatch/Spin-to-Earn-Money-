
import React from 'react';
import { Star } from 'lucide-react'; // A conceptual import for an icon library

// A simple Star icon component as we can't import external libraries
const StarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
);


interface PointsDisplayProps {
  points: number;
}

export const PointsDisplay: React.FC<PointsDisplayProps> = ({ points }) => {
  return (
    <div className="flex items-center justify-center bg-white/30 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border-2 border-white/50 mb-8">
      <StarIcon />
      <span className="ml-3 text-3xl font-bold text-gray-800 tracking-wider">
        {points}
      </span>
    </div>
  );
};
