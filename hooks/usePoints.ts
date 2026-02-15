// FIX: Import `React` to bring its namespace into scope for type annotations.
import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'spinToEarn_points';

export const usePoints = (): [number, React.Dispatch<React.SetStateAction<number>>] => {
  const [points, setPoints] = useState<number>(() => {
    try {
      const storedPoints = window.localStorage.getItem(STORAGE_KEY);
      return storedPoints ? parseInt(storedPoints, 10) : 0;
    } catch (error) {
      console.error('Error reading points from localStorage', error);
      return 0;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, points.toString());
    } catch (error) {
      console.error('Error saving points to localStorage', error);
    }
  }, [points]);

  return [points, setPoints];
};
