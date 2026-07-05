import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { ReactNode } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import { brandGradient } from "../theme/colors";

type Props = {
  children: ReactNode;
  /** Pad content within the safe area (step screens). Splash sets this false. */
  safe?: boolean;
};

/**
 * Full-screen brand green gradient used behind the splash and onboarding steps.
 * Runs from the top-left highlight down to the darker bottom edge, matching the
 * Pocket Budget mockups.
 */
export function GradientBackground({ children, safe = true }: Props) {
  return (
    <LinearGradient
      colors={brandGradient}
      start={{ x: 0.15, y: 0 }}
      end={{ x: 0.85, y: 1 }}
      className="flex-1"
    >
      <StatusBar style="light" />
      {safe ? (
        <SafeAreaView className="flex-1">{children}</SafeAreaView>
      ) : (
        children
      )}
    </LinearGradient>
  );
}
