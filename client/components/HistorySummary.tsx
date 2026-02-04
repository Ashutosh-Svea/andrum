import React from "react";
import { StyleSheet, Pressable, View } from "react-native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface HistorySummaryProps {
  practiceCount: number;
  onPress: () => void;
}

export function HistorySummary({ practiceCount, onPress }: HistorySummaryProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, { backgroundColor: theme.backgroundSecondary, borderColor: theme.border }]}
    >
      <View style={styles.content}>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {practiceCount > 0 
            ? `${practiceCount} practice${practiceCount === 1 ? "" : "s"} today`
            : "No practices yet today"
          }
        </ThemedText>
      </View>
      <Feather name="chevron-right" size={16} color={theme.textTertiary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
  },
  content: {
    flex: 1,
  },
});
