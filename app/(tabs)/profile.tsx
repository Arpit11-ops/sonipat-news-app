import { useState } from "react";
import { Pressable, StyleSheet, TextInput, View } from "react-native";

import { Screen } from "../../src/components/ui/Screen";
import { AppText } from "../../src/components/ui/Text";
import { useAppStore } from "../../src/store/useAppStore";
import { colors, spacing } from "../../src/theme";
import { signIn as firebaseSignIn, signUp as firebaseSignUp } from "../../src/lib/firebase/auth";

export default function ProfileRoute() {
  const user = useAppStore((state) => state.user);
  const signOut = useAppStore((state) => state.signOut);
  const authPromptMessage = useAppStore((state) => state.authPromptMessage);
  const clearAuthPrompt = useAppStore((state) => state.clearAuthPrompt);
  const isLoading = useAppStore((state) => state.isLoading);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <Screen>
      <View style={styles.content}>
        <View style={styles.header}>
          <AppText variant="title">Profile</AppText>
          <AppText style={styles.copy} variant="body">
            This local sign-in flow keeps the app usable now and can be swapped to Firebase later.
          </AppText>
        </View>

        {authPromptMessage ? (
          <Pressable onPress={clearAuthPrompt} style={styles.promptCard}>
            <AppText variant="title">Action requires sign in</AppText>
            <AppText style={styles.copy} variant="body">
              {authPromptMessage}
            </AppText>
            <AppText style={styles.dismiss} variant="caption">
              Tap to dismiss
            </AppText>
          </Pressable>
        ) : null}

        {!user ? (
          <View style={styles.card}>
            <AppText variant="title">{isSignUp ? "Create Account" : "Sign in"}</AppText>
            {error ? <AppText style={styles.error} variant="caption">{error}</AppText> : null}
            <TextInput
              autoCapitalize="none"
              keyboardType="email-address"
              onChangeText={setEmail}
              placeholder="Email address"
              placeholderTextColor={colors.textSecondary}
              style={styles.input}
              value={email}
            />
            <TextInput
              autoCapitalize="none"
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor={colors.textSecondary}
              secureTextEntry
              style={styles.input}
              value={password}
            />
            <Pressable
              disabled={isLoading}
              onPress={async () => {
                if (!email.trim() || !password.trim()) {
                  setError("Please fill in all fields");
                  return;
                }
                setError(null);
                try {
                  if (isSignUp) {
                    await firebaseSignUp(email.trim(), password.trim());
                  } else {
                    await firebaseSignIn(email.trim(), password.trim());
                  }
                } catch (err: any) {
                  setError(err.message || "Authentication failed");
                }
              }}
              style={[styles.primaryButton, isLoading && { opacity: 0.5 }]}
            >
              <AppText style={styles.primaryButtonText} variant="caption">
                {isLoading ? "Please wait..." : (isSignUp ? "Sign Up" : "Sign In")}
              </AppText>
            </Pressable>
            <Pressable onPress={() => {
              setIsSignUp(!isSignUp);
              setError(null);
            }}>
              <AppText style={styles.toggleText} variant="caption">
                {isSignUp ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
              </AppText>
            </Pressable>
          </View>
        ) : (
          <View style={styles.card}>
            <AppText variant="title">Signed in as</AppText>
            <AppText style={styles.copy} variant="body">
              {user.email}
            </AppText>
            <Pressable disabled={isLoading} onPress={signOut} style={styles.secondaryButton}>
              <AppText variant="caption">{isLoading ? "Signing out..." : "Sign out"}</AppText>
            </Pressable>
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.lg,
  },
  header: {
    gap: spacing.xs,
  },
  copy: {
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 24,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.xl,
  },
  promptCard: {
    backgroundColor: "#fff3ea",
    borderColor: "#e9c7ad",
    borderRadius: 24,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.xl,
  },
  dismiss: {
    color: colors.accent,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: "#fffaf2",
    borderColor: colors.border,
    borderRadius: 16,
    borderWidth: 1,
    color: colors.textPrimary,
    fontSize: 16,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: colors.textPrimary,
    borderRadius: 999,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  primaryButtonText: {
    color: colors.surface,
    textTransform: "uppercase",
  },
  secondaryButton: {
    alignItems: "center",
    backgroundColor: "#f1e7d6",
    borderRadius: 999,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  error: {
    color: "#ff4444",
    marginBottom: spacing.xs,
  },
  toggleText: {
    color: colors.accent,
    textAlign: "center",
    marginTop: spacing.sm,
  },
});
