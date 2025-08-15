import {StyleSheet, Text, View, Platform } from 'react-native'
import React from 'react';
import { StatusBar } from "expo-status-bar";
import { theme } from '@/theme';
import { useRouter } from "expo-router";
import { useUserStore } from "@/store/userStore";
import { PlantlyButton } from "../components/PlantlyButton";
import { LinearGradient } from "expo-linear-gradient";
import { PlantlyImage } from "@/components/PlantlyImage";
import { useFonts, Caveat_400Regular } from '@expo-google-fonts/caveat';


export default function OnboardingScreen() {
  const router = useRouter();
  const toggleHasOnboarded = useUserStore((state) => state.toggleHasOnboarded);

  // Load the Caveat font
  const [fontsLoaded] = useFonts({
    Caveat_400Regular,
  });

  if (!fontsLoaded) return null;

  const handlePress = () => {
    toggleHasOnboarded();
    router.replace("/");
  };

  return (
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      colors={[theme.colorGreen, theme.colorAppleGreen, theme.colorLimeGreen]}
      style={styles.container}
    >
      <StatusBar style="light"/>
      <View>
        <Text style={styles.heading}>Plantly</Text>
        <Text style={styles.tagline}>
          Keep your plants healthy and hydrated
        </Text>
      </View>
      <PlantlyImage />
      <PlantlyButton title="Let me in!" onPress={handlePress} />
    </LinearGradient>
  );
}


  

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-evenly",
    alignItems: "center",
    backgroundColor: theme.colorWhite,
    paddingHorizontal: 10,
  },
  heading: {
    fontSize: 42,
    color: theme.colorWhite,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
    fontFamily: "Caveat_400Regular", 
  },
  tagline: {
    fontSize: 34,
    color: theme.colorWhite,
    textAlign: "center",
    fontFamily: "Caveat_400Regular", 
  },
});

