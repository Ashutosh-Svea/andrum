import React, { useState, useEffect } from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { ThemedText } from "@/components/ThemedText";
import { getSoundscapeById } from "@/data/soundscapes";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type SoundPlayerRouteProp = RouteProp<RootStackParamList, "SoundPlayer">;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function SoundPlayerScreen() {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<SoundPlayerRouteProp>();
  
  const soundscape = getSoundscapeById(route.params.soundscapeId);
  const [isPlaying, setIsPlaying] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState((soundscape?.duration || 2) * 60);
  
  const pulseScale = useSharedValue(1);
  const buttonScale = useSharedValue(1);

  useEffect(() => {
    if (isPlaying) {
      pulseScale.value = withRepeat(
        withTiming(1.1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
    } else {
      pulseScale.value = withSpring(1);
    }
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying || timeRemaining <= 0) return;
    
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          setIsPlaying(false);
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [isPlaying, timeRemaining]);

  const handleStop = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    navigation.goBack();
  };

  const handlePlayPause = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsPlaying(!isPlaying);
  };

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (!soundscape) {
    return (
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <ThemedText>Soundscape not found</ThemedText>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <Pressable onPress={handleStop} style={styles.closeButton}>
          <Feather name="x" size={24} color={theme.text} />
        </Pressable>
      </View>

      <View style={styles.content}>
        <Animated.View style={[styles.pulseContainer, pulseStyle]}>
          <View style={[styles.pulseRing, { borderColor: theme.primary + "30" }]}>
            <View style={[styles.pulseCenter, { backgroundColor: theme.primary }]}>
              <Pressable onPress={handlePlayPause}>
                <Feather 
                  name={isPlaying ? "pause" : "play"} 
                  size={40} 
                  color={theme.buttonText} 
                />
              </Pressable>
            </View>
          </View>
        </Animated.View>

        <ThemedText type="h3" style={styles.title}>
          {soundscape.title}
        </ThemedText>
        
        <ThemedText type="h2" style={[styles.timer, { color: theme.primary }]}>
          {formatTime(timeRemaining)}
        </ThemedText>

        <View style={[styles.movementCueContainer, { backgroundColor: theme.backgroundSecondary }]}>
          <ThemedText type="practice" style={[styles.movementCue, { color: theme.textSecondary }]}>
            {soundscape.movementCue}
          </ThemedText>
        </View>

        <View style={styles.audioPlaceholder}>
          <ThemedText type="caption" style={{ color: theme.textTertiary }}>
            Audio placeholder - replace with your soundscape
          </ThemedText>
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <AnimatedPressable
          onPress={handleStop}
          onPressIn={() => { buttonScale.value = withSpring(0.96); }}
          onPressOut={() => { buttonScale.value = withSpring(1); }}
          style={[
            styles.stopButton,
            { backgroundColor: theme.alert },
            buttonAnimatedStyle,
          ]}
        >
          <Feather name="square" size={24} color={theme.buttonText} />
          <ThemedText type="body" style={{ color: theme.buttonText, marginLeft: Spacing.sm, fontWeight: "600" }}>
            Stop
          </ThemedText>
        </AnimatedPressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: Spacing.lg,
  },
  closeButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing["3xl"],
  },
  pulseContainer: {
    marginBottom: Spacing["3xl"],
  },
  pulseRing: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  pulseCenter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    textAlign: "center",
    marginBottom: Spacing.md,
  },
  timer: {
    textAlign: "center",
    marginBottom: Spacing["3xl"],
  },
  movementCueContainer: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xl,
  },
  movementCue: {
    textAlign: "center",
    lineHeight: 26,
  },
  audioPlaceholder: {
    padding: Spacing.md,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
  },
  stopButton: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
});
