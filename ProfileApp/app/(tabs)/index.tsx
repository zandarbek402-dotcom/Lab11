import React from 'react';
import { SafeAreaView, ScrollView, StatusBar, StyleSheet } from 'react-native';
import { ProfileCard } from '../../src/components/ProfileCard';
import { ContactSection } from '../../src/components/ContactSection';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <ProfileCard
          name="Aruzhan"
          role="Frontend Developer"
          avatar="https://via.placeholder.com/100"
          bio="I am learning React Native and building my first mobile app with Expo."
        />
        <ContactSection />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f7',
  },
  content: {
    paddingVertical: 16,
  },
});