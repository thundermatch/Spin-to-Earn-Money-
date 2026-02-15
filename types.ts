
// This file is for global type definitions.

// Define the structure of the Monetag ad SDK on the window object
// to inform TypeScript about its existence and shape.
declare global {
  interface Window {
    tl?: {
      sdk?: {
        show: (options?: { onClose?: () => void; onError?: () => void; }) => void;
      };
    };
  }
}

// Define the structure for a prize on the spinning wheel.
export interface Prize {
  id: number;
  label: string;
  value: number;
  weight: number; // Higher weight means higher probability
  color: string;
}
