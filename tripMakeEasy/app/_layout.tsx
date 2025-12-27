import { ThemeProvider, useTheme } from "@/hooks/Theme";
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";

function ThemedStatusBar() {
  const { colors } = useTheme();

  return (
    <StatusBar
      style={colors.statusBarStyle} // "light" | "dark"
      translucent
      backgroundColor="transparent"
    />
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <ThemedStatusBar />
      <Slot />
    </ThemeProvider>
  );
}
