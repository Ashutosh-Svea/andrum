import React, { useState } from "react";
import { StyleSheet, Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as Clipboard from "expo-clipboard";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Phrase, PhraseTone } from "@/types";
import { phraseToneLabels } from "@/data/phrases";

interface PhraseCardProps {
  phrase: Phrase;
  language: "en" | "sv";
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function PhraseCard({ phrase, language }: PhraseCardProps) {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);
  const scale = useSharedValue(1);
  const checkScale = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const checkAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
    opacity: checkScale.value,
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const handleCopy = async () => {
    const text = language === "en" ? phrase.textEn : phrase.textSv;
    await Clipboard.setStringAsync(text);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setCopied(true);
    checkScale.value = withSequence(
      withSpring(1.2, { damping: 10, stiffness: 200 }),
      withSpring(1, { damping: 10, stiffness: 200 })
    );
    setTimeout(() => {
      setCopied(false);
      checkScale.value = withTiming(0, { duration: 200 });
    }, 1500);
  };

  const getToneColor = (tone: PhraseTone): string => {
    switch (tone) {
      case "polite":
        return theme.success;
      case "firm":
        return theme.alert;
      case "minimal":
        return theme.textTertiary;
      default:
        return theme.textSecondary;
    }
  };

  const text = language === "en" ? phrase.textEn : phrase.textSv;

  return (
    <AnimatedPressable
      onPress={handleCopy}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        { backgroundColor: theme.backgroundDefault, borderColor: theme.border },
        animatedStyle,
      ]}
    >
      <View style={styles.content}>
        <View style={styles.toneRow}>
          <View style={[styles.toneBadge, { backgroundColor: getToneColor(phrase.tone) + "20" }]}>
            <ThemedText type="caption" style={{ color: getToneColor(phrase.tone) }}>
              {phraseToneLabels[phrase.tone]}
            </ThemedText>
          </View>
        </View>
        <ThemedText type="body" style={styles.phraseText}>
          {text}
        </ThemedText>
      </View>
      <View style={styles.copyContainer}>
        {copied ? (
          <Animated.View style={checkAnimatedStyle}>
            <Feather name="check" size={20} color={theme.success} />
          </Animated.View>
        ) : (
          <Feather name="copy" size={18} color={theme.textTertiary} />
        )}
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  content: {
    flex: 1,
  },
  toneRow: {
    flexDirection: "row",
    marginBottom: Spacing.sm,
  },
  toneBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  phraseText: {
    lineHeight: 22,
  },
  copyContainer: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: Spacing.sm,
  },
});
