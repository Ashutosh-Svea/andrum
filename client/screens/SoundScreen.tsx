import React from "react";
import { StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { SoundCard } from "@/components/SoundCard";
import { ThemedText } from "@/components/ThemedText";
import { soundscapes } from "@/data/soundscapes";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function SoundScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();

  const handleSoundPress = (soundscapeId: string) => {
    navigation.navigate("SoundPlayer", { soundscapeId });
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
      <ThemedText type="small" style={[styles.intro, { color: theme.textSecondary }]}>
        Quick access to 2-3 minute sound-supported regulation. Each includes a movement cue.
      </ThemedText>

      {soundscapes.map((soundscape) => (
        <SoundCard
          key={soundscape.id}
          soundscape={soundscape}
          onPress={() => handleSoundPress(soundscape.id)}
        />
      ))}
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
  intro: {
    marginBottom: Spacing.xl,
    lineHeight: 22,
  },
});
