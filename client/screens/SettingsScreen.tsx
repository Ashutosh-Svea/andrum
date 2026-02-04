import React, { useState } from "react";
import { StyleSheet, View, Switch, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { ThemedText } from "@/components/ThemedText";
import { LanguageToggle } from "@/components/LanguageToggle";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme } = useTheme();
  
  const [workStartTime, setWorkStartTime] = useState("08:00");
  const [workEndTime, setWorkEndTime] = useState("17:00");
  const [lunchStartTime, setLunchStartTime] = useState("12:00");
  const [language, setLanguage] = useState<"en" | "sv">("en");
  const [companionModeEnabled, setCompanionModeEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  return (
    <KeyboardAwareScrollViewCompat
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: insets.bottom + Spacing.xl,
        },
      ]}
    >
      <View style={styles.section}>
        <ThemedText type="h4" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          Work Hours
        </ThemedText>
        
        <View style={[styles.settingRow, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <ThemedText type="body">Work Start</ThemedText>
          <ThemedText type="body" style={{ color: theme.primary }}>{workStartTime}</ThemedText>
        </View>
        
        <View style={[styles.settingRow, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <ThemedText type="body">Work End</ThemedText>
          <ThemedText type="body" style={{ color: theme.primary }}>{workEndTime}</ThemedText>
        </View>
        
        <View style={[styles.settingRow, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <ThemedText type="body">Lunch Start</ThemedText>
          <ThemedText type="body" style={{ color: theme.primary }}>{lunchStartTime}</ThemedText>
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText type="h4" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          Language
        </ThemedText>
        
        <View style={[styles.settingRow, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <ThemedText type="body">Phrase Language</ThemedText>
          <LanguageToggle value={language} onChange={setLanguage} />
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText type="h4" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          Companion Mode
        </ThemedText>
        
        <View style={[styles.settingRow, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <View style={{ flex: 1 }}>
            <ThemedText type="body">Companion Mode</ThemedText>
            <ThemedText type="caption" style={{ color: theme.textTertiary, marginTop: Spacing.xs }}>
              Gentle suggestions throughout your workday
            </ThemedText>
          </View>
          <Switch
            value={companionModeEnabled}
            onValueChange={setCompanionModeEnabled}
            trackColor={{ false: theme.backgroundTertiary, true: theme.primary + "80" }}
            thumbColor={companionModeEnabled ? theme.primary : theme.textTertiary}
          />
        </View>
        
        <View style={[styles.settingRow, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
          <View style={{ flex: 1 }}>
            <ThemedText type="body">Notifications</ThemedText>
            <ThemedText type="caption" style={{ color: theme.textTertiary, marginTop: Spacing.xs }}>
              Optional reminders (never nagging)
            </ThemedText>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: theme.backgroundTertiary, true: theme.primary + "80" }}
            thumbColor={notificationsEnabled ? theme.primary : theme.textTertiary}
          />
        </View>
      </View>

      <View style={styles.footerSection}>
        <ThemedText type="caption" style={{ color: theme.textTertiary, textAlign: "center" }}>
          ANDRUM v1.0.0
        </ThemedText>
        <ThemedText type="caption" style={{ color: theme.textTertiary, textAlign: "center", marginTop: Spacing.xs }}>
          A breathing space inside your workday.
        </ThemedText>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
  section: {
    marginBottom: Spacing["3xl"],
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing.sm,
  },
  footerSection: {
    marginTop: Spacing["4xl"],
    paddingVertical: Spacing.xl,
  },
});
