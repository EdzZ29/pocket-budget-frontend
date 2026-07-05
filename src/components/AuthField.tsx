import { Text, TextInput, TextInputProps, View } from "react-native";

type Props = TextInputProps & {
  label: string;
};

/** Labeled text input styled for the dark-green auth screens. */
export function AuthField({ label, ...inputProps }: Props) {
  return (
    <View className="gap-2">
      <Text className="text-sm font-semibold text-white/90">{label}</Text>
      <TextInput
        placeholderTextColor="rgba(255,255,255,0.45)"
        className="h-14 rounded-2xl border border-white/15 bg-white/10 px-4 text-base text-white"
        {...inputProps}
      />
    </View>
  );
}
