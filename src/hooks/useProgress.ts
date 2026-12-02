import { useCallback, useEffect, useState } from 'react';

export interface ChildProgress {
  practicedLetters: string[];
  masteredWords: string[];
  blendedWords: string[];
  stars: number;
  gamesWon: number;
  speechSlow: boolean;
  soundEffects: boolean;
}

const STORAGE_KEY = 'little_sprouts_english_progress_v1';

const DEFAULT_PROGRESS: ChildProgress = {
  practicedLetters: [],
  masteredWords: [],
  blendedWords: [],
  stars: 0,
  gamesWon: 0,
  speechSlow: true,
  soundEffects: true,
};

function loadProgress(): ChildProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ChildProgress>;
    return {
      practicedLetters: Array.isArray(parsed.practicedLetters) ? parsed.practicedLetters : [],
      masteredWords: Array.isArray(parsed.masteredWords) ? parsed.masteredWords : [],
      blendedWords: Array.isArray(parsed.blendedWords) ? parsed.blendedWords : [],
      stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
      gamesWon: typeof parsed.gamesWon === 'number' ? parsed.gamesWon : 0,
      speechSlow: typeof parsed.speechSlow === 'boolean' ? parsed.speechSlow : true,
      soundEffects: typeof parsed.soundEffects === 'boolean' ? parsed.soundEffects : true,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ChildProgress>(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const markLetterPracticed = useCallback((letter: string) => {
    setProgress((prev) => {
      if (prev.practicedLetters.includes(letter)) return prev;
      return {
        ...prev,
        practicedLetters: [...prev.practicedLetters, letter],
        stars: prev.stars + 1,
      };
    });
  }, []);

  const toggleMasteredWord = useCallback((word: string) => {
    setProgress((prev) => {
      const exists = prev.masteredWords.includes(word);
      return {
        ...prev,
        masteredWords: exists
          ? prev.masteredWords.filter((w) => w !== word)
          : [...prev.masteredWords, word],
        stars: exists ? Math.max(0, prev.stars - 1) : prev.stars + 1,
      };
    });
  }, []);

  const markWordBlended = useCallback((word: string) => {
    setProgress((prev) => {
      if (prev.blendedWords.includes(word)) return prev;
      return {
        ...prev,
        blendedWords: [...prev.blendedWords, word],
        stars: prev.stars + 1,
      };
    });
  }, []);

  const recordGameWin = useCallback((bonusStars = 2) => {
    setProgress((prev) => ({
      ...prev,
      gamesWon: prev.gamesWon + 1,
      stars: prev.stars + bonusStars,
    }));
  }, []);

  const toggleSpeechSlow = useCallback(() => {
    setProgress((prev) => ({ ...prev, speechSlow: !prev.speechSlow }));
  }, []);

  const toggleSoundEffects = useCallback(() => {
    setProgress((prev) => ({ ...prev, soundEffects: !prev.soundEffects }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      speechSlow: prev.speechSlow,
      soundEffects: prev.soundEffects,
    }));
  }, []);

  return {
    progress,
    markLetterPracticed,
    toggleMasteredWord,
    markWordBlended,
    recordGameWin,
    toggleSpeechSlow,
    toggleSoundEffects,
    resetProgress,
  };
}
