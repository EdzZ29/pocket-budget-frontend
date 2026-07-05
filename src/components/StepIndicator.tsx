import { View } from "react-native";

type Props = {
  count: number;
  /** Zero-based index of the active step. */
  activeIndex: number;
};

/** Page dots for onboarding — the active step renders as an elongated bar. */
export function StepIndicator({ count, activeIndex }: Props) {
  return (
    <View className="flex-row items-center justify-center gap-2">
      {Array.from({ length: count }).map((_, i) => (
        <View
          key={i}
          className={
            i === activeIndex
              ? "h-1.5 w-6 rounded-full bg-white"
              : "h-1.5 w-1.5 rounded-full bg-white/35"
          }
        />
      ))}
    </View>
  );
}
