import React from "react";
import { StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { CategorySection } from "@/components/CategorySection";
import { SituationCard } from "@/components/SituationCard";
import { situations, situationCategoryLabels } from "@/data/situations";
import { SituationCategory } from "@/types";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const categories: SituationCategory[] = ["social", "regulation", "boosting", "soothing", "resetting", "sovereignty"];

export default function SituationsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();

  const handleSituationPress = (practiceId: string) => {
    navigation.navigate("Practice", { practiceId });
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
      {categories.map((category) => {
        const categorySituations = situations.filter((s) => s.category === category);
        return (
          <CategorySection
            key={category}
            title={situationCategoryLabels[category]}
            initiallyExpanded={category === "social" || category === "regulation"}
          >
            {categorySituations.map((situation) => (
              <SituationCard
                key={situation.id}
                title={situation.title}
                onPress={() => handleSituationPress(situation.practiceId)}
              />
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
});
