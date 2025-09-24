import React from 'react';
import { ImageBackground, StyleSheet, ViewStyle } from 'react-native';
import { useGame } from '../context/GameContext';

interface BackgroundImageProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

const BackgroundImage: React.FC<BackgroundImageProps> = ({ children, style }) => {
  const { state } = useGame();
  
  // Маппинг ID фонов на изображения
  const backgroundImages = {
    '1': require('../assets/img/Baiteders/bg1.png'),
    '2': require('../assets/img/Baiteders/bg2.png'),
    '3': require('../assets/img/Baiteders/bg3.png'),
    '4': require('../assets/img/Baiteders/bg4.png'),
  };

  // Используем bg1.png по умолчанию, если контекст еще не загружен или фон не найден
  const currentBackground = backgroundImages[state?.equippedBackground as keyof typeof backgroundImages] || backgroundImages['1'];

  return (
    <ImageBackground
      source={currentBackground}
      style={[styles.backgroundImage, style]}
      resizeMode="cover"
    >
      {children}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});

export default BackgroundImage;
