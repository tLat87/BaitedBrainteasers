import React, { useEffect, useRef } from 'react';
import { ImageBackground, StyleSheet, ViewStyle, Animated } from 'react-native';

interface OnboardingBackgroundImageProps {
  children: React.ReactNode;
  style?: ViewStyle;
  slideIndex: number;
}

const OnboardingBackgroundImage: React.FC<OnboardingBackgroundImageProps> = ({ 
  children, 
  style, 
  slideIndex 
}) => {
  const fadeAnim = useRef(new Animated.Value(1)).current;

  // Маппинг индексов слайдов на фоновые изображения
  const backgroundImages = [
    require('../assets/img/Baiteders/bg1.png'), // Слайд 0 - Underwater Treasure
    require('../assets/img/Baiteders/bg2.png'), // Слайд 1 - Sunset Beach
    require('../assets/img/Baiteders/bg3.png'), // Слайд 2 - Deep Ocean
    require('../assets/img/Baiteders/bg4.png'), // Слайд 3 - Coral Reef
  ];

  // Используем bg1.png по умолчанию, если индекс выходит за пределы массива
  const currentBackground = backgroundImages[slideIndex] || backgroundImages[0];

  // Анимация смены фона
  useEffect(() => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.3,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [slideIndex, fadeAnim]);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <ImageBackground
        source={currentBackground}
        style={[styles.backgroundImage, style]}
        resizeMode="cover"
      >
        {children}
      </ImageBackground>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});

export default OnboardingBackgroundImage;
