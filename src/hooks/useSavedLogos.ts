import { useState, useEffect } from "react";

interface SavedLogo {
  id: string;
  base64: string;
  timestamp: number;
}

const STORAGE_KEY = "foto-de-prato-saved-logos";
const MAX_LOGOS = 5;

export const useSavedLogos = () => {
  const [savedLogos, setSavedLogos] = useState<SavedLogo[]>([]);

  // Load saved logos from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const logos: SavedLogo[] = JSON.parse(stored);
        setSavedLogos(logos);
      }
    } catch (error) {
      console.error("Error loading saved logos:", error);
    }
  }, []);

  // Save a new logo (add to beginning, remove oldest if exceeds MAX_LOGOS)
  const saveLogo = (base64: string) => {
    try {
      const newLogo: SavedLogo = {
        id: `logo-${Date.now()}`,
        base64,
        timestamp: Date.now(),
      };

      // Check if logo already exists (same base64)
      const existingIndex = savedLogos.findIndex(logo => logo.base64 === base64);
      
      let updatedLogos: SavedLogo[];
      if (existingIndex !== -1) {
        // Move existing logo to front
        updatedLogos = [
          savedLogos[existingIndex],
          ...savedLogos.filter((_, i) => i !== existingIndex)
        ];
      } else {
        // Add new logo to front
        updatedLogos = [newLogo, ...savedLogos];
        
        // Keep only the latest MAX_LOGOS
        if (updatedLogos.length > MAX_LOGOS) {
          updatedLogos = updatedLogos.slice(0, MAX_LOGOS);
        }
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLogos));
      setSavedLogos(updatedLogos);
    } catch (error) {
      console.error("Error saving logo:", error);
    }
  };

  // Delete a specific logo
  const deleteLogo = (logoId: string) => {
    try {
      const updatedLogos = savedLogos.filter(logo => logo.id !== logoId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLogos));
      setSavedLogos(updatedLogos);
    } catch (error) {
      console.error("Error deleting logo:", error);
    }
  };

  // Clear all saved logos
  const clearAllLogos = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setSavedLogos([]);
    } catch (error) {
      console.error("Error clearing logos:", error);
    }
  };

  return {
    savedLogos,
    saveLogo,
    deleteLogo,
    clearAllLogos,
  };
};
