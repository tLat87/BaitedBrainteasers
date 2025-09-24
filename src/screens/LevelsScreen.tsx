import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import BackgroundImage from '../components/BackgroundImage';

const { width } = Dimensions.get('window');

interface LevelsScreenProps {
  navigation: any;
}

const LevelsScreen: React.FC<LevelsScreenProps> = ({ navigation }) => {
  const levels = Array.from({ length: 20 }, (_, i) => i + 1);
  const unlockedLevels = 1; // Start with level 1 unlocked

  const handleLevelPress = (level: number) => {
    if (level <= unlockedLevels) {
      navigation.navigate('RiddleGame', { level });
    }
  };

  const handleBack = () => {
    navigation.navigate('Home');
  };

  return (
    <BackgroundImage style={styles.container}>
      {/* Background Elements */}
      <View style={styles.backgroundElements}>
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
        <Text style={styles.headerTitle}>LEVELS</Text>
        <View style={styles.coinContainer}>
          <Text style={styles.coinIcon}>🪙</Text>
          <Text style={styles.coinText}>0</Text>
        </View>
      </View>

      {/* Levels Grid */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.levelsGrid}>
          {levels.map((level) => (
            <TouchableOpacity
              key={level}
              style={[
                styles.levelButton,
                level > unlockedLevels && styles.lockedLevelButton,
              ]}
              onPress={() => handleLevelPress(level)}
              disabled={level > unlockedLevels}
            >
              <Text
                style={[
                  styles.levelText,
                  level > unlockedLevels && styles.lockedLevelText,
                ]}
              >
                LEVEL {level}
              </Text>
              {level > unlockedLevels && (
                <Text style={styles.lockIcon}>🔒</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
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
  shipWheel: {
    position: 'absolute',
    top: '20%',
    left: '5%',
    width: 80,
    height: 80,
  },
  anchor: {
    position: 'absolute',
    bottom: '20%',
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F97316',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  levelsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  levelButton: {
    backgroundColor: '#F97316',
    width: (width - 60) / 2,
    paddingVertical: 20,
    borderRadius: 15,
    marginBottom: 15,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  lockedLevelButton: {
    backgroundColor: '#64748B',
    opacity: 0.6,
  },
  levelText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  lockedLevelText: {
    color: '#94A3B8',
  },
  lockIcon: {
    fontSize: 16,
    marginTop: 5,
  },
});

export default LevelsScreen;
