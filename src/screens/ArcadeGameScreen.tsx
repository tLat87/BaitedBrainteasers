import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import BackgroundImage from '../components/BackgroundImage';
import { useGame } from '../context/GameContext';

const { width, height } = Dimensions.get('window');

interface ArcadeGameScreenProps {
  navigation: any;
  route: any;
}

const ArcadeGameScreen: React.FC<ArcadeGameScreenProps> = ({ navigation, route }) => {
  const { mode } = route.params;
  const { state, actions } = useGame();
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameActive, setGameActive] = useState(false);
  const [targetFish, setTargetFish] = useState<'green' | 'blue' | 'purple' | 'orange'>('green');
  const [fishPosition, setFishPosition] = useState({ x: width / 2, y: height / 2 });
  const [fishVisible, setFishVisible] = useState(false);

  useEffect(() => {
    if (gameActive && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      endGame();
    }
  }, [timeLeft, gameActive]);

  useEffect(() => {
    if (gameActive) {
      const fishTimer = setInterval(() => {
        setFishVisible(true);
        setFishPosition({
          x: Math.random() * (width - 100),
          y: Math.random() * (height - 200) + 100,
        });
        
        setTimeout(() => {
          setFishVisible(false);
        }, 2000);
      }, 3000);

      return () => clearInterval(fishTimer);
    }
  }, [gameActive]);

  const startGame = () => {
    setGameActive(true);
    setScore(0);
    setTimeLeft(30);
    setTargetFish(['green', 'blue', 'purple', 'orange'][Math.floor(Math.random() * 4)] as 'green' | 'blue' | 'purple' | 'orange');
  };

  const endGame = async () => {
    setGameActive(false);
    
    // Начисляем бонусные монеты за финальный счет
    const bonusCoins = Math.floor(score / 50); // 1 монета за каждые 50 очков
    if (bonusCoins > 0) {
      await actions.addCoins(bonusCoins);
    }
    
    Alert.alert(
      'Game Over!',
      `Your score: ${score}${bonusCoins > 0 ? `\nBonus coins earned: ${bonusCoins}` : ''}`,
      [
        {
          text: 'Play Again',
          onPress: startGame,
        },
        {
          text: 'Back to Arcade',
          onPress: () => navigation.navigate('Arcade'),
        },
      ]
    );
  };

  const catchFish = async () => {
    if (fishVisible) {
      const newScore = score + 10;
      setScore(newScore);
      
      // Начисляем монеты за пойманную рыбу (1 монета за каждую рыбу)
      await actions.addCoins(1);
      
      setFishVisible(false);
      setTargetFish(['green', 'blue', 'purple', 'orange'][Math.floor(Math.random() * 4)] as 'green' | 'blue' | 'purple' | 'orange');
    }
  };

  const handlePause = () => {
    setIsPaused(true);
    setGameActive(false);
  };

  const handleResume = () => {
    setIsPaused(false);
    setGameActive(true);
  };

  const handleBackToArcade = () => {
    navigation.navigate('Home');
  };

  const getFishIcon = (type: string) => {
    switch (type) {
      case 'green': return '🐟';
      case 'blue': return '🐠';
      case 'purple': return '🐡';
      case 'orange': return '🦀';
      default: return '🐟';
    }
  };

  if (isPaused) {
    return (
      <BackgroundImage style={styles.container}>
        <View style={styles.pausedContainer}>
          <View style={styles.pausedTitle}>
            <Text style={styles.pausedTitleText}>PAUSED</Text>
          </View>
          
          <View style={styles.pausedMessage}>
            <Text style={styles.pausedMessageText}>
              THE FISH ARE CIRCLING. READY WHEN YOU ARE
            </Text>
          </View>
          
          <View style={styles.pausedButtons}>
            <TouchableOpacity style={styles.homeButton} onPress={handleBackToArcade}>
              <Text style={styles.homeButtonText}>🏠</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.resumeButton} onPress={handleResume}>
              <Text style={styles.resumeButtonText}>RESUME</Text>
            </TouchableOpacity>
          </View>
        </View>
      </BackgroundImage>
    );
  }

  if (!gameActive) {
    return (
      <BackgroundImage style={styles.container}>
        <View style={styles.startContainer}>
          <Text style={styles.gameTitle}>ARCADE FISHING</Text>
          <Text style={styles.gameDescription}>
            Catch fish as they appear! Tap when you see a fish to catch it.
          </Text>
          <TouchableOpacity style={styles.startButton} onPress={startGame}>
            <Text style={styles.startButtonText}>START GAME</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.backButton} onPress={handleBackToArcade}>
            <Text style={styles.backButtonText}>BACK</Text>
          </TouchableOpacity>
        </View>
      </BackgroundImage>
    );
  }

  return (
    <BackgroundImage style={styles.container}>
      {/* Background Elements */}
      <View style={styles.backgroundElements}>
        <Image
          source={{ uri: 'PLACEHOLDER_CORAL_PATH' }}
          style={styles.coral}
          resizeMode="contain"
        />
        <Image
          source={{ uri: 'PLACEHOLDER_ANCHOR_PATH' }}
          style={styles.anchor}
          resizeMode="contain"
        />
        <Image
          source={{ uri: 'PLACEHOLDER_SHIP_WHEEL_PATH' }}
          style={styles.shipWheel}
          resizeMode="contain"
        />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.pauseButton} onPress={handlePause}>
          <Text style={styles.pauseButtonText}>⏸️</Text>
        </TouchableOpacity>
        
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreText}>Score: {score}</Text>
        </View>
        
        <View style={styles.coinContainer}>
          <Text style={styles.coinIcon}>🪙</Text>
          <Text style={styles.coinText}>{state.coins}</Text>
        </View>
        
        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>Time: {timeLeft}s</Text>
        </View>
      </View>

      {/* Target Fish */}
      <View style={styles.targetContainer}>
        <Text style={styles.targetText}>Catch: {getFishIcon(targetFish)}</Text>
      </View>

      {/* Fish */}
      {fishVisible && (
        <TouchableOpacity
          style={[
            styles.fish,
            {
              left: fishPosition.x,
              top: fishPosition.y,
            },
          ]}
          onPress={catchFish}
        >
          <Text style={styles.fishIcon}>{getFishIcon(targetFish)}</Text>
        </TouchableOpacity>
      )}

      {/* Instructions */}
      <View style={styles.instructionsContainer}>
        <Text style={styles.instructionsText}>
          Tap the fish when it appears!
        </Text>
      </View>
    </BackgroundImage>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundElements: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  coral: {
    position: 'absolute',
    bottom: '10%',
    left: '5%',
    width: 60,
    height: 60,
  },
  anchor: {
    position: 'absolute',
    bottom: '15%',
    right: '10%',
    width: 50,
    height: 50,
  },
  shipWheel: {
    position: 'absolute',
    bottom: '20%',
    left: '10%',
    width: 70,
    height: 70,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  pauseButton: {
    backgroundColor: '#F97316',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  pauseButtonText: {
    fontSize: 20,
  },
  scoreContainer: {
    backgroundColor: '#F97316',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  scoreText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  coinContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F97316',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  coinIcon: {
    fontSize: 16,
    marginRight: 5,
  },
  coinText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  timeContainer: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  timeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  targetContainer: {
    position: 'absolute',
    top: 120,
    left: '50%',
    transform: [{ translateX: -50 }],
    backgroundColor: '#10B981',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  targetText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  fish: {
    position: 'absolute',
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  fishIcon: {
    fontSize: 40,
  },
  instructionsContainer: {
    position: 'absolute',
    bottom: 100,
    left: '50%',
    transform: [{ translateX: -50 }],
    backgroundColor: 'rgba(59, 130, 246, 0.8)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  instructionsText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  startContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  gameTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#F97316',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  gameDescription: {
    fontSize: 18,
    color: '#E2E8F0',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  startButton: {
    backgroundColor: '#F97316',
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderRadius: 25,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  startButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  backButton: {
    backgroundColor: '#64748B',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  pausedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  pausedTitle: {
    backgroundColor: '#F97316',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 15,
    marginBottom: 30,
  },
  pausedTitleText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  pausedMessage: {
    backgroundColor: '#3B82F6',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginBottom: 40,
  },
  pausedMessageText: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  pausedButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  homeButton: {
    backgroundColor: '#F97316',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeButtonText: {
    fontSize: 24,
  },
  resumeButton: {
    backgroundColor: '#F97316',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  resumeButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ArcadeGameScreen;
