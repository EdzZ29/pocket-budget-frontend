import { Image } from "expo-image";
import { ImageSourcePropType, Text, View } from "react-native";

type Props = {
  /** Central figure emoji (used when no `image` is supplied). */
  figure: string;
  /** Floating finance glyphs shown in badges around the figure. */
  items: string[];
  /**
   * Optional real illustration. Drop a PNG in assets/images and pass
   * require("../../assets/images/your-art.png") to replace the placeholder.
   */
  image?: ImageSourcePropType;
};

/**
 * Onboarding illustration. Renders a provided image if given, otherwise a
 * lightweight emoji-based placeholder (central figure + floating finance
 * badges) that approximates the mockup without an art asset.
 */
export function StepIllustration({ figure, items, image }: Props) {
  if (image) {
    return <Image source={image} className="h-72 w-full" contentFit="contain" />;
  }

  return (
    <View className="items-center justify-center gap-5">
      <View className="flex-row gap-11">
        {items.slice(0, 2).map((glyph, i) => (
          <Badge key={i} glyph={glyph} />
        ))}
      </View>

      <Text className="text-center text-8xl">{figure}</Text>

      <View className="flex-row gap-11">
        {items.slice(2, 4).map((glyph, i) => (
          <Badge key={i} glyph={glyph} />
        ))}
      </View>
    </View>
  );
}

function Badge({ glyph }: { glyph: string }) {
  return (
    <View className="h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/10">
      <Text className="text-2xl">{glyph}</Text>
    </View>
  );
}
