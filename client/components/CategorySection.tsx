import React, { useState } from "react";
import { StyleSheet, Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";

interface CategorySectionProps {
  title: string;
  children: React.ReactNode;
  initiallyExpanded?: boolean;
}

export function CategorySection({ title, children, initiallyExpanded = true }: CategorySectionProps) {
  const { theme } = useTheme();
  const [expanded, setExpanded] = useState(initiallyExpanded);
  const rotation = useSharedValue(initiallyExpanded ? 1 : 0);

  const iconAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value * 90}deg` }],
  }));

  const handleToggle = () => {
    setExpanded(!expanded);
    rotation.value = withSpring(expanded ? 0 : 1, { damping: 15, stiffness: 150 });
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={handleToggle} style={styles.header}>
        <ThemedText type="h4" style={{ color: theme.textSecondary }}>
          {title}
        </ThemedText>
        <Animated.View style={iconAnimatedStyle}>
          <Feather name="chevron-right" size={20} color={theme.textTertiary} />
        </Animated.View>
      </Pressable>
      {expanded ? <View style={styles.content}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xl,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  content: {},
});
