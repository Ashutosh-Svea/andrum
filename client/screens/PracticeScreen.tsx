import React, { useState, useEffect, useCallback } from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withDelay,
  FadeIn,
  FadeOut,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { ThemedText } from "@/components/ThemedText";
import { getPracticeById } from "@/data/practices";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type PracticeRouteProp = RouteProp<RootStackParamList, "Practice">;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function PracticeScreen() {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<PracticeRouteProp>();
  
  const practice = getPracticeById(route.params.practiceId);
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  
  const stepOpacity = useSharedValue(0);
  const buttonScale = useSharedValue(1);

  useEffect(() => {
    stepOpacity.value = withDelay(200, withSpring(1, { damping: 15 }));
  }, [currentStep]);

  const handleNextStep = useCallback(() => {
    if (!practice) return;
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    if (currentStep < practice.steps.length - 1) {
      stepOpacity.value = 0;
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsComplete(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }, [currentStep, practice]);

  const handleComplete = () => {
    navigation.goBack();
  };

  const handleClose = () => {
    navigation.goBack();
  };

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const stepAnimatedStyle = useAnimatedStyle(() => ({
    opacity: stepOpacity.value,
  }));

  if (!practice) {
    return (
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <ThemedText>Practice not found</ThemedText>
      </View>
    );
  }

  if (isComplete) {
    return (
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
          <Pressable onPress={handleClose} style={styles.closeButton}>
            <Feather name="x" size={24} color={theme.text} />
          </Pressable>
        </View>
        
        <View style={styles.completeContainer}>
          <Animated.View entering={FadeIn.duration(400)}>
            <View style={[styles.checkCircle, { backgroundColor: theme.success }]}>
              <Feather name="check" size={48} color={theme.buttonText} />
            </View>
          </Animated.View>
          
          <Animated.View entering={FadeIn.delay(200).duration(400)}>
            <ThemedText type="h3" style={styles.completeTitle}>
              Practice Complete
            </ThemedText>
            <ThemedText type="body" style={[styles.completeSubtitle, { color: theme.textSecondary }]}>
              You did enough.
            </ThemedText>
          </Animated.View>
          
          <Animated.View entering={FadeIn.delay(400).duration(400)} style={styles.doneButtonContainer}>
            <AnimatedPressable
              onPress={handleComplete}
              onPressIn={() => { buttonScale.value = withSpring(0.96); }}
              onPressOut={() => { buttonScale.value = withSpring(1); }}
              style={[
                styles.doneButton,
                { backgroundColor: theme.primary },
                buttonAnimatedStyle,
              ]}
            >
              <ThemedText type="body" style={{ color: theme.buttonText, fontWeight: "600" }}>
                Done
              </ThemedText>
            </AnimatedPressable>
          </Animated.View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <Pressable onPress={handleClose} style={styles.closeButton}>
          <Feather name="x" size={24} color={theme.text} />
        </Pressable>
        <ThemedText type="caption" style={{ color: theme.textSecondary }}>
          {currentStep + 1} / {practice.steps.length}
        </ThemedText>
        <View style={styles.closeButton} />
      </View>

      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { backgroundColor: theme.backgroundSecondary }]}>
          <View
            style={[
              styles.progressFill,
              {
                backgroundColor: theme.primary,
                width: `${((currentStep + 1) / practice.steps.length) * 100}%`,
              },
            ]}
          />
        </View>
      </View>

      <Pressable style={styles.practiceContent} onPress={handleNextStep}>
        <Animated.View style={stepAnimatedStyle}>
          <ThemedText type="practice" style={styles.stepText}>
            {practice.steps[currentStep]}
          </ThemedText>
        </Animated.View>
        
        <ThemedText type="caption" style={[styles.tapHint, { color: theme.textTertiary }]}>
          Tap to continue
        </ThemedText>
      </Pressable>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <ThemedText type="small" style={{ color: theme.textSecondary, textAlign: "center" }}>
          {practice.title}
        </ThemedText>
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
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
  },
  closeButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.md,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 2,
  },
  practiceContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing["3xl"],
  },
  stepText: {
    textAlign: "center",
    lineHeight: 32,
  },
  tapHint: {
    position: "absolute",
    bottom: Spacing["4xl"],
  },
  footer: {
    paddingHorizontal: Spacing.lg,
  },
  completeContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing["3xl"],
  },
  checkCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing["3xl"],
  },
  completeTitle: {
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  completeSubtitle: {
    textAlign: "center",
  },
  doneButtonContainer: {
    marginTop: Spacing["4xl"],
    width: "100%",
  },
  doneButton: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
    justifyContent: "center",
  },
});
