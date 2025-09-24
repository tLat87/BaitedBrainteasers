import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
  Alert,
} from 'react-native';
import BackgroundImage from '../components/BackgroundImage';
import { useGame } from '../context/GameContext';

const { width, height } = Dimensions.get('window');

interface ShopScreenProps {
  navigation: any;
}

interface Background {
  id: string;
  name: string;
  image: any;
  cost: number;
  unlocked: boolean;
  equipped: boolean;
}

const ShopScreen: React.FC<ShopScreenProps> = ({ navigation }) => {
  const { state, actions } = useGame();
  const [currentBackgroundIndex, setCurrentBackgroundIndex] = useState(0);

  const backgrounds: Background[] = [
    {
      id: '1',
      name: 'Underwater Treasure',
      image: require('../assets/img/Baiteders/bg1.png'),
      cost: 0,
      unlocked: state.unlockedBackgrounds.includes('1'),
      equipped: state.equippedBackground === '1',
    },
    {
      id: '2',
      name: 'Sunset Beach',
      image: require('../assets/img/Baiteders/bg2.png'),
      cost: 24,
      unlocked: state.unlockedBackgrounds.includes('2'),
      equipped: state.equippedBackground === '2',
    },
    {
      id: '3',
      name: 'Deep Ocean',
      image: require('../assets/img/Baiteders/bg3.png'),
      cost: 50,
      unlocked: state.unlockedBackgrounds.includes('3'),
      equipped: state.equippedBackground === '3',
    },
    {
      id: '4',
      name: 'Coral Reef',
      image: require('../assets/img/Baiteders/bg4.png'),
      cost: 75,
      unlocked: state.unlockedBackgrounds.includes('4'),
      equipped: state.equippedBackground === '4',
    },
  ];

  const currentBackground = backgrounds[currentBackgroundIndex];

  const handlePrevious = () => {
    if (currentBackgroundIndex > 0) {
      setCurrentBackgroundIndex(currentBackgroundIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentBackgroundIndex < backgrounds.length - 1) {
      setCurrentBackgroundIndex(currentBackgroundIndex + 1);
    }
  };

  const handleUnlock = async () => {
    if (state.coins >= currentBackground.cost) {
      await actions.unlockBackground(currentBackground.id);
      await actions.addCoins(-currentBackground.cost);
      Alert.alert('Success!', 'Background unlocked!');
    } else {
      Alert.alert('Not Enough Coins', 'You don\'t have enough points to unlock this background.');
    }
  };

  const handleUse = async () => {
    await actions.equipBackground(currentBackground.id);
    Alert.alert('Background Equipped', 'This background is now active!');
  };

  const handleBack = () => {
    navigation.navigate('Home');
  };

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
          source={{ uri: 'PLACEHOLDER_SHIP_WHEEL_PATH' }}
          style={styles.shipWheel}
          resizeMode="contain"
        />
        <Image
          source={{ uri: 'PLACEHOLDER_ANCHOR_PATH' }}
          style={styles.anchor}
          resizeMode="contain"
        />
      </View>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Image source={require('../assets/img/g74.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.shopButton}>
          <Text style={styles.shopButtonText}>SHOP</Text>
        </TouchableOpacity>
        <View style={styles.coinContainer}>
          <Text style={styles.coinIcon}>🪙</Text>
          <Text style={styles.coinText}>{state.coins}</Text>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Background Preview */}
        <View style={styles.previewContainer}>
          <Image
            source={currentBackground.image}
            style={styles.backgroundPreview}
            resizeMode="cover"
          />
          
          {/* Navigation Arrows */}
          <TouchableOpacity
            style={[styles.navButton, styles.leftNavButton]}
            onPress={handlePrevious}
            disabled={currentBackgroundIndex === 0}
          >
            <Text style={styles.navButtonText}>‹</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.navButton, styles.rightNavButton]}
            onPress={handleNext}
            disabled={currentBackgroundIndex === backgrounds.length - 1}
          >
            <Text style={styles.navButtonText}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Background Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.backgroundName}>{currentBackground.name}</Text>
          
          {!currentBackground.unlocked && (
            <View style={styles.costContainer}>
              <Text style={styles.costIcon}>🪙</Text>
              <Text style={styles.costText}>{currentBackground.cost}</Text>
            </View>
          )}
        </View>

        {/* Action Button */}
        <View style={styles.actionContainer}>
          {currentBackground.equipped ? (
            <TouchableOpacity style={styles.equippedButton}>
              <Text style={styles.equippedButtonText}>EQUIPPED</Text>
            </TouchableOpacity>
          ) : currentBackground.unlocked ? (
            <TouchableOpacity style={styles.useButton} onPress={handleUse}>
              <Text style={styles.useButtonText}>USE</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.unlockButton} onPress={handleUnlock}>
              <Text style={styles.unlockButtonText}>UNLOCK</Text>
              <Text style={styles.unlockIcon}>🔒</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Error Message */}
        {!currentBackground.unlocked && state.coins < currentBackground.cost && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>
              YOU DON'T HAVE ENOUGH POINTS TO UNLOCK THIS BACKGROUND.
            </Text>
          </View>
        )}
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
  shipWheel: {
    position: 'absolute',
    bottom: '20%',
    left: '10%',
    width: 80,
    height: 80,
  },
  anchor: {
    position: 'absolute',
    bottom: '15%',
    right: '10%',
    width: 50,
    height: 50,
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
  shopButton: {
    backgroundColor: '#F97316',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  shopButtonText: {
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
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  previewContainer: {
    backgroundColor: 'rgba(59, 130, 246, 0.3)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
    position: 'relative',
    height: height * 0.4,
  },
  backgroundPreview: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
  },
  navButton: {
    position: 'absolute',
    top: '50%',
    backgroundColor: 'rgba(59, 130, 246, 0.8)',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ translateY: -25 }],
  },
  leftNavButton: {
    left: 10,
  },
  rightNavButton: {
    right: 10,
  },
  navButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  infoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  backgroundName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F97316',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  costContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  costIcon: {
    fontSize: 20,
    marginRight: 5,
  },
  costText: {
    color: '#F97316',
    fontSize: 18,
    fontWeight: 'bold',
  },
  actionContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  equippedButton: {
    backgroundColor: '#F97316',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  equippedButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  useButton: {
    backgroundColor: '#F97316',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  useButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  unlockButton: {
    backgroundColor: '#F97316',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  unlockButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 10,
  },
  unlockIcon: {
    fontSize: 16,
  },
  errorContainer: {
    backgroundColor: '#DC2626',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginTop: 20,
  },
  errorText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default ShopScreen;
