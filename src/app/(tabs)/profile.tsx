import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { useAuth } from "../../lib/auth";

export default function Profile() {
  const { user, signOut } = useAuth();

  async function handleSignOut() {
    await signOut();
    router.replace("/login");
  }

  return (
    <View className="flex-1 items-center justify-center gap-6 bg-white px-8">
      <View className="items-center gap-1">
        <Text className="text-2xl font-extrabold text-brand-green-dark">
          {user?.name ?? "Guest"}
        </Text>
        {user?.email ? <Text className="text-slate-500">{user.email}</Text> : null}
      </View>

      <Pressable
        onPress={handleSignOut}
        className="h-12 items-center justify-center rounded-2xl bg-brand-green-mid px-8 active:opacity-90"
      >
        <Text className="text-base font-bold text-white">Sign Out</Text>
      </Pressable>
    </View>
  );
}
