import { Text } from "react-native";

type Props = {
  /** Extra classes for sizing, e.g. "text-[40px] leading-[42px]". */
  className?: string;
};

/** "POCKET BUDGET" wordmark — POCKET in white, BUDGET in the brand accent. */
export function Wordmark({ className = "text-[34px] leading-9" }: Props) {
  return (
    <Text className={`text-center font-extrabold tracking-wide text-white ${className}`}>
      POCKET <Text className="text-brand-accent">BUDGET</Text>
    </Text>
  );
}
