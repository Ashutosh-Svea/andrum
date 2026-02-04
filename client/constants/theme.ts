import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#2A2420",
    textSecondary: "#6B5E52",
    textTertiary: "#9B8E82",
    buttonText: "#FFFFFF",
    tabIconDefault: "#9B8E82",
    tabIconSelected: "#5C4A3A",
    link: "#5C4A3A",
    backgroundRoot: "#F9F7F4",
    backgroundDefault: "#FFFFFF",
    backgroundSecondary: "#F2EDE8",
    backgroundTertiary: "#E5DFD8",
    border: "#E5DFD8",
    primary: "#5C4A3A",
    secondary: "#8B7355",
    success: "#5A7A5A",
    alert: "#A0665C",
    timeBlockMorning: "#D4A574",
    timeBlockFocus: "#7A8C8A",
    timeBlockLunch: "#C9A882",
    timeBlockAfternoon: "#9B8E7D",
    timeBlockEndOfDay: "#6B5E52",
  },
  dark: {
    text: "#F2EDE8",
    textSecondary: "#C9BFB3",
    textTertiary: "#9B8E82",
    buttonText: "#FFFFFF",
    tabIconDefault: "#9B8E82",
    tabIconSelected: "#D4A574",
    link: "#D4A574",
    backgroundRoot: "#1A1614",
    backgroundDefault: "#252220",
    backgroundSecondary: "#302B28",
    backgroundTertiary: "#3B3532",
    border: "#3B3532",
    primary: "#D4A574",
    secondary: "#C9A882",
    success: "#7A9A7A",
    alert: "#C08070",
    timeBlockMorning: "#D4A574",
    timeBlockFocus: "#8A9C9A",
    timeBlockLunch: "#C9A882",
    timeBlockAfternoon: "#B0A090",
    timeBlockEndOfDay: "#9B8E82",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 56,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 30,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  hero: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "600" as const,
    fontFamily: "Fraunces_600SemiBold",
  },
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700" as const,
    fontFamily: "Inter_700Bold",
  },
  h2: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700" as const,
    fontFamily: "Inter_700Bold",
  },
  h3: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "600" as const,
    fontFamily: "Inter_600SemiBold",
  },
  h4: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600" as const,
    fontFamily: "Inter_600SemiBold",
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
    fontFamily: "Inter_400Regular",
  },
  practice: {
    fontSize: 18,
    lineHeight: 28,
    fontWeight: "400" as const,
    fontFamily: "Fraunces_400Regular",
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400" as const,
    fontFamily: "Inter_400Regular",
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "400" as const,
    fontFamily: "Inter_400Regular",
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
    fontFamily: "Inter_400Regular",
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "Inter_400Regular",
    serif: "Fraunces_400Regular",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "Inter_400Regular",
    serif: "Fraunces_400Regular",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "Inter_400Regular, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Fraunces_400Regular, Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
