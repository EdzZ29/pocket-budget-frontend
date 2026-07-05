import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Animated, View } from "react-native";

import { GradientBackground } from "../components/GradientBackground";
import { Wordmark } from "../components/Wordmark";
import { useAuth } from "../lib/auth";

// Minimum time the branded splash stays up, even if auth resolves instantly.
const MIN_SPLASH_MS = 1500;

/**
 * Branded splash. Fades in the wordmark while the persisted session is
 * restored, then routes: signed-in users go straight to the app, everyone
 * else continues to onboarding.
 */
export default function Splash() {
  const { initializing, user } = useAuth();
  const opacity = useRef(new Animated.Value(0)).current;
  const [minElapsed, setMinElapsed] = useState(false);

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 700,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => setMinElapsed(true), MIN_SPLASH_MS);
    return () => clearTimeout(timer);
  }, [opacity]);

  useEffect(() => {
    if (initializing || !minElapsed) return;
    router.replace(user ? "/(tabs)/home" : "/onboarding");
  }, [initializing, minElapsed, user]);

  return (
    <GradientBackground safe={false}>
      <View className="flex-1 items-center justify-center">
        <Animated.View style={{ opacity }}>
          <Wordmark className="text-[40px] leading-[44px]" />
        </Animated.View>
      </View>
    </GradientBackground>
  );
}
