import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import BackgroundImage from '../components/BackgroundImage';

const { width, height } = Dimensions.get('window');

interface ArcadeModeScreenProps {
  navigation: any;
}

const ArcadeModeScreen: React.FC<ArcadeModeScreenProps> = ({ navigation }) => {
  const [selectedMode, setSelectedMode] = useState<'assignment' | 'arcade'>('assignment');

  const handleStartGame = () => {
    navigation.navigate('ArcadeGame', { mode: selectedMode });
  };

  const handleBack = () => {
    navigation.navigate('Home');
  };

  return (
    <BackgroundImage style={styles.container}>
      {/* Background Elements */}
      <View style={styles.backgroundElements}>
        <Image
          source={{ uri: 'PLACEHOLDER_CHARACTER_PATH' }}
          style={styles.character}
          resizeMode="contain"
        />
        <Image
          source={{ uri: 'PLACEHOLDER_PALM_TREE_PATH' }}
          style={styles.palmTree}
          resizeMode="contain"
        />
        <Image
          source={{ uri: 'PLACEHOLDER_SUN_PATH' }}
          style={styles.sun}
          resizeMode="contain"
        />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Image source={require('../assets/img/g74.png')} />

        </TouchableOpacity>
        <TouchableOpacity style={styles.arcadeButton}>
          <Text style={styles.arcadeButtonText}>ARCADE</Text>
        </TouchableOpacity>
        <View style={styles.coinContainer}>
          <Text style={styles.coinIcon}>🪙</Text>
          <Text style={styles.coinText}>0</Text>
        </View>
      </View>

      {/* Mode Selection */}
      <View style={styles.content}>
        <TouchableOpacity
          style={[
            styles.modeButton,
            selectedMode === 'assignment' && styles.selectedModeButton,
          ]}
          onPress={() => setSelectedMode('assignment')}
        >
          <Text style={styles.modeButtonText}>ASSIGNMENT CHAIN</Text>
        </TouchableOpacity>

        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionText}>
            {selectedMode === 'assignment'
              ? 'CATCH THE ASSIGNED FISH WITHOUT MISTAKES. COMPLETE ONE ASSIGNMENT TO GET THE NEXT'
              : 'CATCH THESE FISH. ANY ORDER. ONE MISTAKE ENDS THE RUN'}
          </Text>
          
          {selectedMode === 'arcade' && (
            <View style={styles.targetFishContainer}>
              <View style={styles.fishTarget}>
                <Text style={styles.fishIcon}>🐟</Text>
                <Text style={styles.fishCount}>3</Text>
              </View>
              <View style={styles.fishTarget}>
                <Text style={styles.fishIcon}>🐠</Text>
                <Text style={styles.fishCount}>3</Text>
              </View>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={styles.startButton}
          onPress={handleStartGame}
        >
          <Text style={styles.startButtonText}>
            {selectedMode === 'assignment' ? 'PLAY' : 'START'}
          </Text>
        </TouchableOpacity>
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
  character: {
    position: 'absolute',
    top: '25%',
    left: '50%',
    transform: [{ translateX: -50 }],
    width: 120,
    height: 120,
  },
  palmTree: {
    position: 'absolute',
    top: '15%',
    left: '10%',
    width: 80,
    height: 80,
  },
  sun: {
    position: 'absolute',
    top: '10%',
    right: '15%',
    width: 60,
    height: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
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
  backButtonText: {
    fontSize: 24,
  },
  arcadeButton: {
    backgroundColor: '#F97316',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  arcadeButtonText: {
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  coinIcon: {
    fontSize: 20,
    marginRight: 5,
  },
  coinText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modeButton: {
    backgroundColor: '#F97316',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 15,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  selectedModeButton: {
    backgroundColor: '#DC2626',
  },
  modeButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  descriptionContainer: {
    backgroundColor: '#3B82F6',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginBottom: 40,
    width: '100%',
  },
  descriptionText: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 20,
  },
  targetFishContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fishTarget: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 15,
  },
  fishIcon: {
    fontSize: 24,
    marginRight: 5,
  },
  fishCount: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  startButton: {
    backgroundColor: '#F97316',
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderRadius: 25,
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
});

export default ArcadeModeScreen;
