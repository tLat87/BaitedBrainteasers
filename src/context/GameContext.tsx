import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { StorageUtils, UserProgress, GameSettings } from '../utils/storage';

// Game state interface
interface GameState {
  userProgress: UserProgress;
  coins: number;
  unlockedBackgrounds: string[];
  equippedBackground: string;
  settings: GameSettings;
  isLoading: boolean;
}

// Action types
type GameAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_USER_PROGRESS'; payload: UserProgress }
  | { type: 'SET_COINS'; payload: number }
  | { type: 'ADD_COINS'; payload: number }
  | { type: 'UNLOCK_BACKGROUND'; payload: string }
  | { type: 'EQUIP_BACKGROUND'; payload: string }
  | { type: 'UPDATE_SETTINGS'; payload: GameSettings }
  | { type: 'COMPLETE_LEVEL'; payload: number }
  | { type: 'RESET_PROGRESS' };

// Initial state
const initialState: GameState = {
  userProgress: {
    currentLevel: 1,
    completedLevels: [],
    totalScore: 0,
    riddlesSolved: 0,
    arcadeGamesPlayed: 0,
    arcadeHighScore: 0,
  },
  coins: 0,
  unlockedBackgrounds: ['1'],
  equippedBackground: '1',
  settings: {
    soundEnabled: true,
    musicEnabled: true,
    notificationsEnabled: true,
    hapticFeedbackEnabled: true,
  },
  isLoading: true,
};

// Reducer
const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_USER_PROGRESS':
      return { ...state, userProgress: action.payload };
    
    case 'SET_COINS':
      return { ...state, coins: action.payload };
    
    case 'ADD_COINS':
      return { ...state, coins: state.coins + action.payload };
    
    case 'UNLOCK_BACKGROUND':
      return {
        ...state,
        unlockedBackgrounds: [...state.unlockedBackgrounds, action.payload],
      };
    
    case 'EQUIP_BACKGROUND':
      return { ...state, equippedBackground: action.payload };
    
    case 'UPDATE_SETTINGS':
      return { ...state, settings: action.payload };
    
    case 'COMPLETE_LEVEL':
      return {
        ...state,
        userProgress: {
          ...state.userProgress,
          completedLevels: [...state.userProgress.completedLevels, action.payload],
          currentLevel: Math.max(state.userProgress.currentLevel, action.payload + 1),
        },
      };
    
    case 'RESET_PROGRESS':
      return initialState;
    
    default:
      return state;
  }
};

// Context
const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  actions: {
    completeLevel: (level: number) => Promise<void>;
    addCoins: (amount: number) => Promise<void>;
    unlockBackground: (backgroundId: string) => Promise<void>;
    equipBackground: (backgroundId: string) => Promise<void>;
    updateSettings: (settings: GameSettings) => Promise<void>;
    resetProgress: () => Promise<void>;
  };
} | null>(null);

// Provider component
export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Load initial data
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        dispatch({ type: 'SET_LOADING', payload: true });
        
        const [
          userProgress,
          coins,
          unlockedBackgrounds,
          equippedBackground,
          settings,
        ] = await Promise.all([
          StorageUtils.getUserProgress(),
          StorageUtils.getCoins(),
          StorageUtils.getUnlockedBackgrounds(),
          StorageUtils.getEquippedBackground(),
          StorageUtils.getSettings(),
        ]);

        dispatch({ type: 'SET_USER_PROGRESS', payload: userProgress });
        dispatch({ type: 'SET_COINS', payload: coins });
        dispatch({ type: 'UNLOCK_BACKGROUND', payload: unlockedBackgrounds.join(',') });
        dispatch({ type: 'EQUIP_BACKGROUND', payload: equippedBackground });
        dispatch({ type: 'UPDATE_SETTINGS', payload: settings });
      } catch (error) {
        console.error('Error loading initial data:', error);
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    loadInitialData();
  }, []);

  // Actions
  const actions = {
    completeLevel: async (level: number) => {
      try {
        await StorageUtils.completeLevel(level);
        dispatch({ type: 'COMPLETE_LEVEL', payload: level });
      } catch (error) {
        console.error('Error completing level:', error);
      }
    },

    addCoins: async (amount: number) => {
      try {
        const newAmount = await StorageUtils.addCoins(amount);
        dispatch({ type: 'SET_COINS', payload: newAmount });
      } catch (error) {
        console.error('Error adding coins:', error);
      }
    },

    unlockBackground: async (backgroundId: string) => {
      try {
        await StorageUtils.unlockBackground(backgroundId);
        dispatch({ type: 'UNLOCK_BACKGROUND', payload: backgroundId });
      } catch (error) {
        console.error('Error unlocking background:', error);
      }
    },

    equipBackground: async (backgroundId: string) => {
      try {
        await StorageUtils.equipBackground(backgroundId);
        dispatch({ type: 'EQUIP_BACKGROUND', payload: backgroundId });
      } catch (error) {
        console.error('Error equipping background:', error);
      }
    },

    updateSettings: async (settings: GameSettings) => {
      try {
        await StorageUtils.saveSettings(settings);
        dispatch({ type: 'UPDATE_SETTINGS', payload: settings });
      } catch (error) {
        console.error('Error updating settings:', error);
      }
    },

    resetProgress: async () => {
      try {
        await StorageUtils.clearAllData();
        dispatch({ type: 'RESET_PROGRESS' });
      } catch (error) {
        console.error('Error resetting progress:', error);
      }
    },
  };

  return (
    <GameContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </GameContext.Provider>
  );
};

// Hook to use game context
export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

