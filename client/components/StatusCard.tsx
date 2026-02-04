import React from "react";
import { StyleSheet, View } from "react-native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Colors } from "@/constants/theme";
import { TimeBlock, WorkdayStatus } from "@/types";

interface StatusCardProps {
  status: WorkdayStatus;
  statusLabel: string;
  timeBlock: TimeBlock;
  timeBlockLabel: string;
}

export function StatusCard({ status, statusLabel, timeBlock, timeBlockLabel }: StatusCardProps) {
  const { theme, isDark } = useTheme();
  
  const colors = isDark ? Colors.dark : Colors.light;
  
  const getTimeBlockColor = (): string => {
    switch (timeBlock) {
      case "morning":
        return colors.timeBlockMorning;
      case "focus":
        return colors.timeBlockFocus;
      case "lunch":
        return colors.timeBlockLunch;
      case "afternoon":
        return colors.timeBlockAfternoon;
      case "endOfDay":
        return colors.timeBlockEndOfDay;
      default:
        return colors.textSecondary;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
      <View style={styles.statusRow}>
        <View style={[styles.statusDot, { backgroundColor: status === "active" ? colors.success : colors.textTertiary }]} />
        <ThemedText type="body" style={{ color: theme.text }}>
          {statusLabel}
        </ThemedText>
      </View>
      <View style={styles.timeBlockRow}>
        <Feather name="clock" size={14} color={getTimeBlockColor()} />
        <ThemedText type="small" style={{ color: getTimeBlockColor(), marginLeft: Spacing.xs }}>
          {timeBlockLabel}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Spacing.sm,
  },
  timeBlockRow: {
    flexDirection: "row",
    alignItems: "center",
  },
});
