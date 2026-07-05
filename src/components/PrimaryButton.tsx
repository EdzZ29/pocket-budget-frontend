import { ActivityIndicator, Pressable, Text } from "react-native";

type Props = {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
};

/** Accent-colored primary action button with a loading state. */
export function PrimaryButton({ label, onPress, loading, disabled }: Props) {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      className={`h-14 flex-row items-center justify-center rounded-2xl bg-brand-accent active:opacity-90 ${
        isDisabled ? "opacity-60" : ""
      }`}
    >
      {loading ? (
        <ActivityIndicator color="#064E28" />
      ) : (
        <Text className="text-base font-extrabold text-brand-green-dark">{label}</Text>
      )}
    </Pressable>
  );
}
