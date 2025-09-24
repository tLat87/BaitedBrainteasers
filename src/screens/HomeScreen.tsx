import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import BackgroundImage from '../components/BackgroundImage';
import { useGame } from '../context/GameContext';

const { width, height } = Dimensions.get('window');

interface HomeScreenProps {
  navigation: any;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { state } = useGame();
  
  const handlePlay = () => {
    navigation.navigate('Levels');
  };

  const handleArcade = () => {
    navigation.navigate('Arcade');
  };

  const handleShop = () => {
    navigation.navigate('Shop');
  };

  const handleSettings = () => {
    navigation.navigate('Settings');
  };

  return (
    <BackgroundImage style={styles.container}>
      {/* Background Elements */}
      

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.homeButton} onPress={handleSettings}>
          <Image source={require('../assets/img/g107.png')} />
        </TouchableOpacity>
        <View style={styles.coinContainer}>
          <Text style={styles.coinIcon}>🪙</Text>
          <Text style={styles.coinText}>{state.coins}</Text>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <Image source={require('../assets/img/main.png')} style={{width: 260, height:200}}/>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.playButton} onPress={handlePlay}>
            <Image source={require('../assets/img/Frame39.png')} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.arcadeButton} onPress={handleArcade}>
            <Image source={require('../assets/img/Frame32.png')} /> 
          </TouchableOpacity>

          <TouchableOpacity style={styles.shopButton} onPress={handleShop}>
            <Image source={require('../assets/img/Frame33.png')} />
          </TouchableOpacity>

         
        </View>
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
  seahorse: {
    position: 'absolute',
    top: '20%',
    right: '10%',
    width: 60,
    height: 60,
  },
  shipWheel: {
    position: 'absolute',
    top: '40%',
    left: '5%',
    width: 80,
    height: 80,
  },
  anchor: {
    position: 'absolute',
    bottom: '30%',
    left: '10%',
    width: 50,
    height: 50,
  },
  treasureChest: {
    position: 'absolute',
    bottom: '20%',
    right: '15%',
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
  homeButton: {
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
  homeButtonText: {
    fontSize: 24,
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
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#F97316',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3B82F6',
    textAlign: 'center',
    marginBottom: 60,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  playButton: {

    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    marginBottom: 20,
    shadowRadius: 4.65,
    elevation: 8,
  },
  arcadeButton: {
    marginBottom: 20,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  shopButton: {
    marginBottom: 20,

    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  settingsButton: {
    backgroundColor: '#64748B',
    width: '80%',
    paddingVertical: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default HomeScreen;
