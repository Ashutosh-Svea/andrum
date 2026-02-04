import React from "react";
import { StyleSheet, Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface LanguageToggleProps {
  value: "en" | "sv";
  onChange: (value: "en" | "sv") => void;
}

export function LanguageToggle({ value, onChange }: LanguageToggleProps) {
  const { theme } = useTheme();
  const translateX = useSharedValue(value === "en" ? 0 : 1);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value * 44 }],
  }));

  const handlePress = (newValue: "en" | "sv") => {
    if (newValue !== value) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      translateX.value = withSpring(newValue === "en" ? 0 : 1, { damping: 15, stiffness: 150 });
      onChange(newValue);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundSecondary }]}>
      <Animated.View 
        style={[
          styles.indicator, 
          { backgroundColor: theme.primary },
          indicatorStyle,
        ]} 
      />
      <Pressable onPress={() => handlePress("en")} style={styles.option}>
        <ThemedText 
          type="small" 
          style={{ color: value === "en" ? theme.buttonText : theme.textSecondary }}
        >
          EN
        </ThemedText>
      </Pressable>
      <Pressable onPress={() => handlePress("sv")} style={styles.option}>
        <ThemedText 
          type="small" 
          style={{ color: value === "sv" ? theme.buttonText : theme.textSecondary }}
        >
          SV
        </ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: BorderRadius.sm,
    padding: 4,
    position: "relative",
  },
  indicator: {
    position: "absolute",
    width: 40,
    height: 28,
    borderRadius: BorderRadius.xs,
    top: 4,
    left: 4,
  },
  option: {
    width: 40,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
});
