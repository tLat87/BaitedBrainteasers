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

const { width, height } = Dimensions.get('window');

interface RiddleGameScreenProps {
  navigation: any;
  route: any;
}

interface Riddle {
  id: number;
  question: string;
  answer: string;
  hint: string;
}

const RiddleGameScreen: React.FC<RiddleGameScreenProps> = ({ navigation, route }) => {
  const { level } = route.params;
  const [currentRiddle, setCurrentRiddle] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [lives, setLives] = useState(3);
  const [hints, setHints] = useState(1);
  const [showHint, setShowHint] = useState(false);

  // Sample riddles - in real app, these would come from a database
  const riddles: Riddle[] = [
    {
      id: 1,
      question: 'I SIT ON YOUR LINE AND WATCH THE WATER; WHEN I DIP, YOU STRIKE',
      answer: 'BOBBER',
      hint: 'A fishing float that goes underwater when fish bite',
    },
    {
      id: 2,
      question: 'I AM A FISH THAT SWIMS IN SCHOOLS AND IS OFTEN CAUGHT FOR FOOD',
      answer: 'HERRING',
      hint: 'A small silver fish that travels in large groups',
    },
    {
      id: 3,
      question: 'I AM THE PLACE WHERE FISH ARE KEPT ALIVE AFTER BEING CAUGHT',
      answer: 'LIVEBOX',
      hint: 'A container that keeps fish alive in water',
    },
  ];

  const currentRiddleData = riddles[currentRiddle];

  useEffect(() => {
    setUserAnswer('');
    setShowHint(false);
  }, [currentRiddle]);

  const handleLetterPress = (letter: string) => {
    if (userAnswer.length < currentRiddleData.answer.length) {
      setUserAnswer(userAnswer + letter);
    }
  };

  const handleBackspace = () => {
    setUserAnswer(userAnswer.slice(0, -1));
  };

  const handleSubmit = () => {
    if (userAnswer.toUpperCase() === currentRiddleData.answer.toUpperCase()) {
      // Correct answer
      if (currentRiddle < riddles.length - 1) {
        setCurrentRiddle(currentRiddle + 1);
      } else {
        // Level completed
        Alert.alert(
          'Level Complete!',
          'Congratulations! You completed this level.',
          [
            {
              text: 'Next Level',
              onPress: () => navigation.navigate('Home'),
            },
          ]
        );
      }
    } else {
      // Wrong answer
      if (lives > 1) {
        setLives(lives - 1);
        setUserAnswer('');
      } else {
        Alert.alert(
          'Game Over',
          'You ran out of lives! Try again.',
          [
            {
              text: 'Try Again',
              onPress: () => {
                setLives(3);
                setUserAnswer('');
                setCurrentRiddle(0);
              },
            },
            {
              text: 'Back to Levels',
              onPress: () => navigation.navigate('Home'),
            },
          ]
        );
      }
    }
  };

  const handleHint = () => {
    if (hints > 0) {
      setHints(hints - 1);
      setShowHint(true);
    }
  };

  const handlePause = () => {
    Alert.alert(
      'Paused',
      'Game is paused. What would you like to do?',
      [
        {
          text: 'Resume',
          onPress: () => {},
        },
            {
              text: 'Back to Levels',
              onPress: () => navigation.navigate('Home'),
            },
      ]
    );
  };

  const renderAnswerSlots = () => {
    const slots = [];
    for (let i = 0; i < currentRiddleData.answer.length; i++) {
      const letter = userAnswer[i] || '';
      slots.push(
        <View key={i} style={styles.answerSlot}>
          <Text style={styles.answerLetter}>{letter}</Text>
        </View>
      );
    }
    return slots;
  };

  const keyboard = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
  ];

  return (
    <BackgroundImage style={styles.container}>
      {/* Background Elements */}
      <View style={styles.backgroundElements}>
        <Image
          source={require('../assets/img/874f9015d52dacc21ed9bb4020d7a1651f6ae1c9.png')}
          style={styles.seahorse}
          resizeMode="contain"
        />
      
      </View>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.pauseButton} onPress={handlePause}>
          <Text style={styles.pauseButtonText}>⏸️</Text>
        </TouchableOpacity>
        <View style={styles.livesContainer}>
          <Text style={styles.livesIcon}>🛟</Text>
          <Text style={styles.livesText}>{lives}</Text>
        </View>
        <View style={styles.hintsContainer}>
          <Text style={styles.hintsIcon}>💎</Text>
          <Text style={styles.hintsText}>{hints}</Text>
        </View>
      </View>

      {/* Riddle Section */}
     
      <View style={styles.riddleSection}>
        <View style={styles.riddleTitle}>
          <Text style={styles.riddleTitleText}>RIDDLE {currentRiddle + 1}</Text>
        </View>
        
        <Image
          source={require('../assets/img/5028018ca102efba270b2474a0dd3909694dea70.png')}
          style={{width: 300, height: 300, alignSelf: 'center'}}
          resizeMode="contain"
        />
        <View style={styles.riddleContainer}>
          <Text style={styles.riddleText}>{currentRiddleData.question}</Text>
        </View>

        {/* Answer Slots */}
        <View style={styles.answerContainer}>
          {renderAnswerSlots()}
        </View>

        {/* Hint */}
        {showHint && (
          <View style={styles.hintContainer}>
            <Text style={styles.hintText}>{currentRiddleData.hint}</Text>
          </View>
        )}
      </View>

      {/* Keyboard */}
      <View style={styles.keyboardContainer}>
        {keyboard.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.keyboardRow}>
            {row.map((letter) => (
              <TouchableOpacity
                key={letter}
                style={styles.keyButton}
                onPress={() => handleLetterPress(letter)}
              >
                <Text style={styles.keyText}>{letter}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
        
        <View style={styles.keyboardRow}>
          <TouchableOpacity style={styles.specialKey} onPress={handleBackspace}>
            <Text style={styles.specialKeyText}>⌫</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.specialKey} onPress={handleSubmit}>
            <Text style={styles.specialKeyText}>✓</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Hint Button */}
      <TouchableOpacity
        style={[styles.hintButton, hints === 0 && styles.disabledButton]}
        onPress={handleHint}
        disabled={hints === 0}
      >
        <Text style={styles.hintButtonText}>💡</Text>
      </TouchableOpacity>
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
  seahorse: {
    position: 'absolute',
    top: '15%',
    right: '5%',
    width: 50,
    height: 50,
  },
  shipWheel: {
    position: 'absolute',
    top: '25%',
    left: '5%',
    width: 60,
    height: 60,
  },
  anchor: {
    position: 'absolute',
    bottom: '25%',
    left: '8%',
    width: 40,
    height: 40,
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
  livesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F97316',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  livesIcon: {
    fontSize: 20,
    marginRight: 5,
  },
  livesText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  hintsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F97316',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  hintsIcon: {
    fontSize: 20,
    marginRight: 5,
  },
  hintsText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  riddleSection: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  riddleTitle: {
    backgroundColor: '#F97316',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginBottom: 20,
    alignSelf: 'center',
  },
  riddleTitleText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  riddleContainer: {
    backgroundColor: '#3B82F6',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginBottom: 30,
  },
  riddleText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 24,
  },
  answerContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 20,
  },
  answerSlot: {
    backgroundColor: '#FFFFFF',
    width: 40,
    height: 40,
    borderRadius: 8,
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  answerLetter: {
    color: '#1E3A8A',
    fontSize: 20,
    fontWeight: 'bold',
  },
  hintContainer: {
    backgroundColor: '#10B981',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginTop: 20,
  },
  hintText: {
    color: '#FFFFFF',
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  keyboardContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  keyboardRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
  },
  keyButton: {
    backgroundColor: '#FFFFFF',
    width: 35,
    height: 35,
    borderRadius: 8,
    margin: 2,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  keyText: {
    color: '#1E3A8A',
    fontSize: 16,
    fontWeight: 'bold',
  },
  specialKey: {
    backgroundColor: '#F97316',
    width: 60,
    height: 35,
    borderRadius: 8,
    margin: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  specialKeyText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  hintButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    backgroundColor: '#F97316',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  disabledButton: {
    backgroundColor: '#64748B',
    opacity: 0.6,
  },
  hintButtonText: {
    fontSize: 24,
  },
});

export default RiddleGameScreen;
