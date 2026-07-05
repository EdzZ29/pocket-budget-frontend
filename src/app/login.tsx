import { Link, router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";

import { AuthField } from "../components/AuthField";
import { GradientBackground } from "../components/GradientBackground";
import { PrimaryButton } from "../components/PrimaryButton";
import { Wordmark } from "../components/Wordmark";
import { ApiError } from "../lib/api";
import { useAuth } from "../lib/auth";

export default function Login() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const canSubmit = email.trim().length > 0 && password.length > 0;

  async function submit() {
    if (!canSubmit || loading) return;
    setError(null);
    setLoading(true);
    try {
      await signIn(email.trim(), password);
      router.replace("/(tabs)/home");
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Unable to sign in");
    } finally {
      setLoading(false);
    }
  }

  return (
    <GradientBackground>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerClassName="flex-grow justify-center px-7 py-11"
          keyboardShouldPersistTaps="handled"
        >
          <View className="items-center pb-10">
            <Wordmark className="text-3xl" />
            <Text 
              className="mt-6 text-2xl font-bold text-white"
              numberOfLines={1}
            >
              Welcome back
            </Text>
            <Text className="mt-1 text-sm text-white/70">Sign in to continue</Text>
          </View>

          <View className="gap-4"> 
            <AuthField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              inputMode="email"
            />
            <AuthField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Your password"
              secureTextEntry
              autoCapitalize="none"
              onSubmitEditing={submit}
              returnKeyType="go"
            />

            {error && <Text className="text-sm text-red-200">{error}</Text>}

            <View className="mt-2">
              <PrimaryButton
                label="Sign In"
                onPress={submit}
                loading={loading}
                disabled={!canSubmit}
              />
            </View>
          </View>

          <View className="mt-8 flex-row justify-center gap-1">
            <Text className="text-white/70">Don&apos;t have an account?</Text>
            <Link href="/register" replace className="font-bold text-brand-accent">
              Sign up
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
}
