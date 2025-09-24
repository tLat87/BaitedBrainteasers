// Game data and constants

export interface Riddle {
  id: number;
  question: string;
  answer: string;
  hint: string;
  category: 'fishing' | 'ocean' | 'marine' | 'general';
}

export interface Fish {
  id: string;
  type: 'green' | 'blue' | 'purple' | 'orange';
  name: string;
  icon: string;
}

export interface Background {
  id: string;
  name: string;
  image: string;
  cost: number;
  unlocked: boolean;
  equipped: boolean;
}

export interface Assignment {
  id: string;
  fishType: 'green' | 'blue' | 'purple' | 'orange';
  count: number;
  caught: number;
}

// Sample riddles data
export const RIDDLES: Riddle[] = [
  {
    id: 1,
    question: 'I SIT ON YOUR LINE AND WATCH THE WATER; WHEN I DIP, YOU STRIKE',
    answer: 'BOBBER',
    hint: 'A fishing float that goes underwater when fish bite',
    category: 'fishing',
  },
  {
    id: 2,
    question: 'I AM A FISH THAT SWIMS IN SCHOOLS AND IS OFTEN CAUGHT FOR FOOD',
    answer: 'HERRING',
    hint: 'A small silver fish that travels in large groups',
    category: 'marine',
  },
  {
    id: 3,
    question: 'I AM THE PLACE WHERE FISH ARE KEPT ALIVE AFTER BEING CAUGHT',
    answer: 'LIVEBOX',
    hint: 'A container that keeps fish alive in water',
    category: 'fishing',
  },
  {
    id: 4,
    question: 'I AM THE TOOL USED TO CATCH FISH WITH A HOOK AND LINE',
    answer: 'ROD',
    hint: 'A long flexible pole used for fishing',
    category: 'fishing',
  },
  {
    id: 5,
    question: 'I AM THE SHARP METAL PIECE THAT CATCHES THE FISH',
    answer: 'HOOK',
    hint: 'The curved metal piece that pierces the fish\'s mouth',
    category: 'fishing',
  },
  {
    id: 6,
    question: 'I AM THE THIN STRING THAT CONNECTS THE ROD TO THE HOOK',
    answer: 'LINE',
    hint: 'The thin cord that carries the hook underwater',
    category: 'fishing',
  },
  {
    id: 7,
    question: 'I AM THE SMALL CREATURE USED TO ATTRACT FISH TO THE HOOK',
    answer: 'BAIT',
    hint: 'Food or lure used to attract fish',
    category: 'fishing',
  },
  {
    id: 8,
    question: 'I AM THE LARGE BODY OF SALT WATER WHERE FISH LIVE',
    answer: 'OCEAN',
    hint: 'The vast body of water covering most of Earth',
    category: 'ocean',
  },
  {
    id: 9,
    question: 'I AM THE UNDERWATER STRUCTURE WHERE MANY FISH HIDE',
    answer: 'REEF',
    hint: 'A ridge of rock or coral in the sea',
    category: 'ocean',
  },
  {
    id: 10,
    question: 'I AM THE COLORFUL UNDERWATER PLANT THAT FISH LOVE',
    answer: 'CORAL',
    hint: 'Colorful marine invertebrates that form reefs',
    category: 'ocean',
  },
];

// Fish types for arcade mode
export const FISH_TYPES: Fish[] = [
  {
    id: 'green',
    type: 'green',
    name: 'Green Fish',
    icon: '🐟',
  },
  {
    id: 'blue',
    type: 'blue',
    name: 'Blue Fish',
    icon: '🐠',
  },
  {
    id: 'purple',
    type: 'purple',
    name: 'Purple Fish',
    icon: '🐡',
  },
  {
    id: 'orange',
    type: 'orange',
    name: 'Orange Crab',
    icon: '🦀',
  },
];

// Background themes
export const BACKGROUNDS: Background[] = [
  {
    id: '1',
    name: 'Underwater Treasure',
    image: 'PLACEHOLDER_UNDERWATER_BACKGROUND_PATH',
    cost: 0,
    unlocked: true,
    equipped: true,
  },
  {
    id: '2',
    name: 'Sunset Beach',
    image: 'PLACEHOLDER_SUNSET_BACKGROUND_PATH',
    cost: 24,
    unlocked: false,
    equipped: false,
  },
  {
    id: '3',
    name: 'Deep Ocean',
    image: 'PLACEHOLDER_DEEP_OCEAN_BACKGROUND_PATH',
    cost: 50,
    unlocked: false,
    equipped: false,
  },
  {
    id: '4',
    name: 'Coral Reef',
    image: 'PLACEHOLDER_CORAL_REEF_BACKGROUND_PATH',
    cost: 75,
    unlocked: false,
    equipped: false,
  },
  {
    id: '5',
    name: 'Tropical Lagoon',
    image: 'PLACEHOLDER_TROPICAL_LAGOON_BACKGROUND_PATH',
    cost: 100,
    unlocked: false,
    equipped: false,
  },
];

// Game configuration
export const GAME_CONFIG = {
  INITIAL_LIVES: 3,
  INITIAL_HINTS: 1,
  RIDDLES_PER_LEVEL: 3,
  RIDDLES_INCREMENT_EVERY: 2,
  POINTS_PER_RIDDLE: 10,
  POINTS_PER_LEVEL: 50,
  ARCADE_POINTS_PER_FISH: 5,
  ARCADE_BONUS_POINTS: 25,
};

// Level progression
export const getRiddlesForLevel = (level: number): Riddle[] => {
  const baseRiddles = GAME_CONFIG.RIDDLES_PER_LEVEL;
  const additionalRiddles = Math.floor((level - 1) / GAME_CONFIG.RIDDLES_INCREMENT_EVERY);
  const totalRiddles = baseRiddles + additionalRiddles;
  
  // Return random riddles for the level
  const shuffledRiddles = [...RIDDLES].sort(() => Math.random() - 0.5);
  return shuffledRiddles.slice(0, totalRiddles);
};

// Arcade assignments
export const generateArcadeAssignments = (): Assignment[] => {
  const assignments: Assignment[] = [];
  const fishTypes: ('green' | 'blue' | 'purple' | 'orange')[] = ['green', 'blue', 'purple', 'orange'];
  
  // Generate 3-5 assignments
  const numAssignments = Math.floor(Math.random() * 3) + 3;
  
  for (let i = 0; i < numAssignments; i++) {
    const fishType = fishTypes[Math.floor(Math.random() * fishTypes.length)];
    const count = Math.floor(Math.random() * 3) + 2; // 2-4 fish per assignment
    
    assignments.push({
      id: `assignment_${i}`,
      fishType,
      count,
      caught: 0,
    });
  }
  
  return assignments;
};

