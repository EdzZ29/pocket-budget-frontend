import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { GradientBackground } from "../components/GradientBackground";
import { StepIllustration } from "../components/StepIllustration";
import { StepIndicator } from "../components/StepIndicator";

type Slide = {
  title: string;
  titleAccent: string;
  description: string;
  figure: string;
  items: string[];
};

const SLIDES: Slide[] = [
  {
    title: "Track",
    titleAccent: "Expenses",
    description:
      "Stay on top of your spending by recording your daily expenses in just a few taps. Organize transactions by category and know exactly where your money goes, helping you build smarter financial habits.",
    figure: "🧑‍💼",
    items: ["🧾", "📄", "💳", "📊"],
  },
  {
    title: "Set",
    titleAccent: "Budgets",
    description:
      "Create monthly budgets for each category and let Pocket Budget keep you accountable. Get a clear picture of what's left to spend so you never overshoot your limits again.",
    figure: "🎯",
    items: ["💰", "📅", "📈", "🔔"],
  },
  {
    title: "Reach Your",
    titleAccent: "Goals",
    description:
      "Turn saving into a habit with visual goals and insightful reports. Watch your progress grow week over week and celebrate every milestone on the way to financial freedom.",
    figure: "🏆",
    items: ["🎉", "📊", "💎", "🚀"],
  },
];

/**
 * Swipeable onboarding. Users slide horizontally between the intro slides —
 * no navigation buttons. Swiping past the final slide crosses into an invisible
 * sentinel page, which sends them into the app.
 */
export default function Onboarding() {
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const entered = useRef(false);

  // Total pages = slides + one trailing sentinel used purely as a "swipe to enter" target.
  const enterThreshold = width * (SLIDES.length - 0.5);

  const finishOnboarding = () => {
    if (entered.current) return;
    entered.current = true;
    // Onboarding done -> hand off to authentication.
    router.replace("/login");
  };

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    // Swiped more than halfway into the sentinel page -> continue to sign in.
    if (x >= enterThreshold) {
      finishOnboarding();
      return;
    }
    const next = Math.min(SLIDES.length - 1, Math.round(x / width));
    if (next !== index) setIndex(next);
  };

  return (
    <GradientBackground>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        {SLIDES.map((slide, i) => (
          <View key={i} style={{ width }} className="flex-1 px-7 pt-2">
            <View className="items-center gap-3.5">
              <Text className="text-center text-3xl font-extrabold text-white">
                {slide.title} <Text className="text-brand-accent">{slide.titleAccent}</Text>
              </Text>
              <Text className="px-1.5 text-center text-sm leading-5 text-white/80">
                {slide.description}
              </Text>
            </View>
            <View className="flex-1 items-center justify-center">
              <StepIllustration figure={slide.figure} items={slide.items} />
            </View>
          </View>
        ))}

        {/* Invisible sentinel: swiping into it enters the app. */}
        <View style={{ width }} />
      </ScrollView>

      <View className="px-7 pb-6 pt-2">
        <StepIndicator count={SLIDES.length} activeIndex={index} />
      </View>
    </GradientBackground>
  );
}
