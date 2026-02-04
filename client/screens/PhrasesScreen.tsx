import React, { useState } from "react";
import { StyleSheet, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";

import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { CategorySection } from "@/components/CategorySection";
import { PhraseCard } from "@/components/PhraseCard";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ThemedText } from "@/components/ThemedText";
import { phrases, phraseCategoryLabels } from "@/data/phrases";
import { PhraseCategory } from "@/types";

const categories: PhraseCategory[] = [
  "askingForTime",
  "sayingNo",
  "settingLimits",
  "clarifyingExpectations",
  "endingConversations",
];

export default function PhrasesScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const [language, setLanguage] = useState<"en" | "sv">("en");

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
      <View style={styles.header}>
        <ThemedText type="small" style={{ color: theme.textSecondary, flex: 1 }}>
          Tap any phrase to copy it.
        </ThemedText>
        <LanguageToggle value={language} onChange={setLanguage} />
      </View>

      {categories.map((category) => {
        const categoryPhrases = phrases.filter((p) => p.category === category);
        return (
          <CategorySection
            key={category}
            title={phraseCategoryLabels[category]}
            initiallyExpanded={category === "askingForTime" || category === "sayingNo"}
          >
            {categoryPhrases.map((phrase) => (
              <PhraseCard key={phrase.id} phrase={phrase} language={language} />
            ))}
          </CategorySection>
        );
      })}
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.xl,
  },
});
