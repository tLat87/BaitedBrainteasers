import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import OnboardingBackgroundImage from '../components/OnboardingBackgroundImage';

const { width, height } = Dimensions.get('window');

interface OnboardingScreenProps {
  navigation: any;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ navigation }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Welcome to Baited Fishin\'',
      description: 'Cast into short trips of riddles and surface each answer letter by letter.',
      image: require('../assets/img/main.png'),
      backgroundName: 'Underwater Treasure',
    },
    {
      title: 'Solve Riddles',
      description: 'Early stages start with three riddles per level. Every two levels, another riddle is added.',
      image: require('../assets/img/6b2d8a7103f4fccf15425f6d0c15a2cde9dbcec3.png'),
      backgroundName: 'Sunset Beach',
    },
    {
      title: 'Get Help When Needed',
      description: 'Hints stay simple and fair: reveal a single random letter or unveil the entire word.',
      image: require('../assets/img/874f9015d52dacc21ed9bb4020d7a1651f6ae1c9.png'),
      backgroundName: 'Deep Ocean',
    },
    {
      title: 'Arcade Mode',
      description: 'Catch assigned fish without mistakes. Complete one assignment to get the next.',
      image: require('../assets/img/aec1939ab1752bc05ec39b941ec51d019183ebc0.png'),
      backgroundName: 'Coral Reef',
    },
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigation.replace('Home');
    }
  };

  const skipOnboarding = () => {
    navigation.replace('Home');
  };

  return (
    <OnboardingBackgroundImage slideIndex={currentSlide} style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Image
            source={ slides[currentSlide].image }
            style={styles.image}
            resizeMode="contain"
          />
          
          
          <Text style={styles.title}>{slides[currentSlide].title}</Text>
          
          <Text style={styles.backgroundName}>
            Background: {slides[currentSlide].backgroundName}
          </Text>
          
          <Text style={styles.description}>
            {slides[currentSlide].description}
          </Text>
        </View>

        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentSlide && styles.activeDot,
              ]}
            />
          ))}
        </View>

        <View style={styles.buttonContainer}>
          {/* <TouchableOpacity
            style={styles.skipButton}
            onPress={skipOnboarding}
          >
            <Text style={styles.skipButtonText}>Skip</Text>
          </TouchableOpacity> */}
          
          <TouchableOpacity
            style={styles.nextButton}
            onPress={nextSlide}
          >
            <Image source={require('../assets/img/Frame31.png')} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </OnboardingBackgroundImage>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: width * 0.8,
    height: height * 0.4,
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F97316',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  backgroundName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3B82F6',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  description: {
    fontSize: 16,
    color: '#E2E8F0',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 30,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#64748B',
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#F97316',
  },
  buttonContainer: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    alignItems: 'center',
    alignSelf: 'center',
  },
  skipButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  skipButtonText: {
    color: '#94A3B8',
    fontSize: 16,
  },
  nextButton: {



    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default OnboardingScreen;
