import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
const STORAGE_KEYS = {
  USER_PROGRESS: 'user_progress',
  COINS: 'coins',
  UNLOCKED_BACKGROUNDS: 'unlocked_backgrounds',
  EQUIPPED_BACKGROUND: 'equipped_background',
  SETTINGS: 'settings',
  LEVEL_PROGRESS: 'level_progress',
};

// User progress interface
export interface UserProgress {
  currentLevel: number;
  completedLevels: number[];
  totalScore: number;
  riddlesSolved: number;
  arcadeGamesPlayed: number;
  arcadeHighScore: number;
}

// Default user progress
const DEFAULT_PROGRESS: UserProgress = {
  currentLevel: 1,
  completedLevels: [],
  totalScore: 0,
  riddlesSolved: 0,
  arcadeGamesPlayed: 0,
  arcadeHighScore: 0,
};

// Settings interface
export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  notificationsEnabled: boolean;
  hapticFeedbackEnabled: boolean;
}

// Default settings
const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  musicEnabled: true,
  notificationsEnabled: true,
  hapticFeedbackEnabled: true,
};

// Storage utility functions
export const StorageUtils = {
  // User Progress
  async getUserProgress(): Promise<UserProgress> {
    try {
      const progress = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROGRESS);
      return progress ? JSON.parse(progress) : DEFAULT_PROGRESS;
    } catch (error) {
      console.error('Error getting user progress:', error);
      return DEFAULT_PROGRESS;
    }
  },

  async saveUserProgress(progress: UserProgress): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(progress));
    } catch (error) {
      console.error('Error saving user progress:', error);
    }
  },

  // Coins
  async getCoins(): Promise<number> {
    try {
      const coins = await AsyncStorage.getItem(STORAGE_KEYS.COINS);
      return coins ? parseInt(coins, 10) : 0;
    } catch (error) {
      console.error('Error getting coins:', error);
      return 0;
    }
  },

  async saveCoins(coins: number): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.COINS, coins.toString());
    } catch (error) {
      console.error('Error saving coins:', error);
    }
  },

  async addCoins(amount: number): Promise<number> {
    try {
      const currentCoins = await this.getCoins();
      const newAmount = currentCoins + amount;
      await this.saveCoins(newAmount);
      return newAmount;
    } catch (error) {
      console.error('Error adding coins:', error);
      return 0;
    }
  },

  // Backgrounds
  async getUnlockedBackgrounds(): Promise<string[]> {
    try {
      const backgrounds = await AsyncStorage.getItem(STORAGE_KEYS.UNLOCKED_BACKGROUNDS);
      return backgrounds ? JSON.parse(backgrounds) : ['1']; // Default background unlocked
    } catch (error) {
      console.error('Error getting unlocked backgrounds:', error);
      return ['1'];
    }
  },

  async unlockBackground(backgroundId: string): Promise<void> {
    try {
      const unlocked = await this.getUnlockedBackgrounds();
      if (!unlocked.includes(backgroundId)) {
        unlocked.push(backgroundId);
        await AsyncStorage.setItem(STORAGE_KEYS.UNLOCKED_BACKGROUNDS, JSON.stringify(unlocked));
      }
    } catch (error) {
      console.error('Error unlocking background:', error);
    }
  },

  async getEquippedBackground(): Promise<string> {
    try {
      const background = await AsyncStorage.getItem(STORAGE_KEYS.EQUIPPED_BACKGROUND);
      return background || '1'; // Default background
    } catch (error) {
      console.error('Error getting equipped background:', error);
      return '1';
    }
  },

  async equipBackground(backgroundId: string): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.EQUIPPED_BACKGROUND, backgroundId);
    } catch (error) {
      console.error('Error equipping background:', error);
    }
  },

  // Settings
  async getSettings(): Promise<GameSettings> {
    try {
      const settings = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      return settings ? JSON.parse(settings) : DEFAULT_SETTINGS;
    } catch (error) {
      console.error('Error getting settings:', error);
      return DEFAULT_SETTINGS;
    }
  },

  async saveSettings(settings: GameSettings): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  },

  // Level Progress
  async getLevelProgress(): Promise<Record<number, boolean>> {
    try {
      const progress = await AsyncStorage.getItem(STORAGE_KEYS.LEVEL_PROGRESS);
      return progress ? JSON.parse(progress) : {};
    } catch (error) {
      console.error('Error getting level progress:', error);
      return {};
    }
  },

  async completeLevel(level: number): Promise<void> {
    try {
      const progress = await this.getLevelProgress();
      progress[level] = true;
      await AsyncStorage.setItem(STORAGE_KEYS.LEVEL_PROGRESS, JSON.stringify(progress));
    } catch (error) {
      console.error('Error completing level:', error);
    }
  },

  // Clear all data
  async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
    } catch (error) {
      console.error('Error clearing data:', error);
    }
  },

  // Clear cache
  async clearCache(): Promise<void> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const cacheKeys = keys.filter(key => key.startsWith('cache_'));
      await AsyncStorage.multiRemove(cacheKeys);
    } catch (error) {
      console.error('Error clearing cache:', error);
    }
  },
};

