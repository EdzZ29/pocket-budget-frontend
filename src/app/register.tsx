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

export default function Register() {
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const canSubmit =
    name.trim().length >= 2 && email.trim().length > 0 && password.length >= 6;

  async function submit() {
    if (loading) return;
    if (!canSubmit) {
      setError("Enter a name, a valid email, and a password of at least 6 characters.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await signUp(name.trim(), email.trim(), password);
      router.replace("/(tabs)/home");
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Unable to create account");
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
          contentContainerClassName="flex-grow justify-center px-7 py-10"
          keyboardShouldPersistTaps="handled"
        >
          <View className="items-center pb-10">
            <Wordmark className="text-3xl" />
            <Text className="mt-6 text-2xl font-extrabold text-white">Create account</Text>
            <Text className="mt-1 text-sm text-white/70">
              Start tracking your money today
            </Text>
          </View>

          <View className="gap-4">
            <AuthField
              label="Name"
              value={name}
              onChangeText={setName}
              placeholder="Jane Doe"
              autoCapitalize="words"
              autoComplete="name"
            />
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
              placeholder="At least 6 characters"
              secureTextEntry
              autoCapitalize="none"
              onSubmitEditing={submit}
              returnKeyType="go"
            />

            {error && <Text className="text-sm text-red-200">{error}</Text>}

            <View className="mt-2">
              <PrimaryButton
                label="Create Account"
                onPress={submit}
                loading={loading}
                disabled={!canSubmit}
              />
            </View>
          </View>

          <View className="mt-8 flex-row justify-center gap-1">
            <Text className="text-white/70">Already have an account?</Text>
            <Link href="/login" replace className="font-bold text-brand-accent">
              Sign in
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
}
