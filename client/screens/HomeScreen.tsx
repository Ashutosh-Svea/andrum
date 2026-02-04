import React from "react";
import { StyleSheet, View, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { useTheme } from "@/hooks/useTheme";
import { useWorkdayStatus } from "@/hooks/useWorkdayStatus";
import { Spacing } from "@/constants/theme";
import { StatusCard } from "@/components/StatusCard";
import { PrimaryActionButton } from "@/components/PrimaryActionButton";
import { QuickAccessCard } from "@/components/QuickAccessCard";
import { HistorySummary } from "@/components/HistorySummary";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  
  const { timeBlock, timeBlockLabel, status, statusLabel, primaryAction } = useWorkdayStatus();

  const handlePrimaryAction = () => {
    navigation.navigate("Practice", { practiceId: primaryAction.id });
  };

  const handleSituationsPress = () => {
    navigation.navigate("Main", { screen: "SituationsTab" } as any);
  };

  const handleSoundPress = () => {
    navigation.navigate("Main", { screen: "SoundTab" } as any);
  };

  const handlePhrasesPress = () => {
    navigation.navigate("Main", { screen: "PhrasesTab" } as any);
  };

  const handleHistoryPress = () => {
    navigation.navigate("History");
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing.xl,
        },
      ]}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
      showsVerticalScrollIndicator={false}
    >
      <StatusCard
        status={status}
        statusLabel={statusLabel}
        timeBlock={timeBlock}
        timeBlockLabel={timeBlockLabel}
      />

      <View style={styles.primaryActionContainer}>
        <PrimaryActionButton
          label={primaryAction.label}
          onPress={handlePrimaryAction}
        />
      </View>

      <View style={styles.quickAccessRow}>
        <QuickAccessCard
          title="What's happening?"
          icon="help-circle"
          onPress={handleSituationsPress}
        />
        <View style={{ width: Spacing.sm }} />
        <QuickAccessCard
          title="Sound"
          icon="headphones"
          onPress={handleSoundPress}
        />
        <View style={{ width: Spacing.sm }} />
        <QuickAccessCard
          title="Phrases"
          icon="message-circle"
          onPress={handlePhrasesPress}
        />
      </View>

      <HistorySummary practiceCount={0} onPress={handleHistoryPress} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
  primaryActionContainer: {
    marginTop: Spacing["3xl"],
    marginBottom: Spacing["3xl"],
  },
  quickAccessRow: {
    flexDirection: "row",
    marginBottom: Spacing.xl,
  },
});
