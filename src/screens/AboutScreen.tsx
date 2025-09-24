import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
} from 'react-native';
import BackgroundImage from '../components/BackgroundImage';

interface AboutScreenProps {
  navigation: any;
}

const AboutScreen: React.FC<AboutScreenProps> = ({ navigation }) => {
  const handleBack = () => {
    navigation.navigate('Home');
  };

  const handlePrivacyPolicy = () => {
    // In a real app, you would open the privacy policy URL
    Linking.openURL('https://example.com/privacy-policy');
  };

  const handleTermsOfService = () => {
    // In a real app, you would open the terms of service URL
    Linking.openURL('https://example.com/terms-of-service');
  };

  const handleContactUs = () => {
    // In a real app, you would open email or contact form
    Linking.openURL('mailto:support@baitedfishin.com');
  };

  return (
    <BackgroundImage style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>ABOUT</Text>
        </View>

        {/* Game Logo/Icon */}
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>🎣</Text>
        </View>

        {/* Game Title */}
        <Text style={styles.gameTitle}>BAITED FISHIN' BRAINTEASERS</Text>
        
        {/* Version */}
        <Text style={styles.version}>Version 1.0.0</Text>

        {/* Description */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.description}>
            Baited Fishin' Brainteasers is a fishing-world puzzle game that pairs calm focus with quick sessions. 
            Cast into short trips of riddles and surface each answer letter by letter.
          </Text>
          
          <Text style={styles.description}>
            Early stages start with three riddles per level; every two levels, another riddle is added to keep 
            the challenge growing. When help is needed, hints stay simple and fair: reveal a single random letter 
            or unveil the entire word and continue.
          </Text>
          
          <Text style={styles.description}>
            Clear levels to receive points and use them to unlock new backgrounds that refresh the scene. 
            For a change of pace, Arcade mode issues an assignment listing several species. Slide the angler, 
            tap to cast, and catch only the fish shown—any order, no mistakes.
          </Text>
        </View>

        {/* Features */}
        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>Features</Text>
          
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🧩</Text>
            <Text style={styles.featureText}>Challenging riddles with increasing difficulty</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🎮</Text>
            <Text style={styles.featureText}>Arcade mode for quick fishing challenges</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🎨</Text>
            <Text style={styles.featureText}>Beautiful underwater backgrounds to unlock</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>💡</Text>
            <Text style={styles.featureText}>Fair hint system to help when stuck</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🏆</Text>
            <Text style={styles.featureText}>Progressive level system with rewards</Text>
          </View>
        </View>

        {/* Legal Links */}
       

        {/* Credits */}
        <View style={styles.creditsContainer}>
          <Text style={styles.creditsTitle}>Credits</Text>
          <Text style={styles.creditsText}>
            Developed with ❤️ for puzzle game enthusiasts
          </Text>
          <Text style={styles.creditsText}>
            © 2024 Baited Fishin' Brainteasers. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </BackgroundImage>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  backButton: {
    backgroundColor: '#F97316',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F97316',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 80,
  },
  gameTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F97316',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  version: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 30,
  },
  descriptionContainer: {
    marginBottom: 30,
  },
  description: {
    fontSize: 17,
    color: '#FFFFFF',
    lineHeight: 26,
    marginBottom: 15,
    textAlign: 'justify',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  featuresContainer: {
    marginBottom: 30,
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginBottom: 15,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  featureIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  featureText: {
    flex: 1,
    fontSize: 17,
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  legalContainer: {
    marginBottom: 30,
  },
  legalButton: {
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  legalButtonText: {
    color: '#3B82F6',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  creditsContainer: {
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(59, 130, 246, 0.3)',
  },
  creditsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F97316',
    marginBottom: 10,
  },
  creditsText: {
    fontSize: 15,
    color: '#E2E8F0',
    textAlign: 'center',
    marginBottom: 5,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});

export default AboutScreen;
