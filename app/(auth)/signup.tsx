import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { AppColors } from "@/constants/Colors";
import { auth } from "@/services/firebase";
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function SignUpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleBack = () => {
    router.back();
  };

  const signUpUser = useCallback(async () => {
    // Validation
    if (!username.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (!agreeToTerms) {
      Alert.alert("Error", "Please agree to the terms and conditions");
      return;
    }

    setIsLoading(true);

    try {
      // Create user account
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Update user profile with display name
      if (userCredential.user) {
        await updateProfile(userCredential.user, {
          displayName: username,
        });
      }

      // Navigate to main app
      router.replace("/(tabs)/dashboard");
    } catch (error: any) {
      const errorMessage = error.message || "An error occurred during sign up";
      Alert.alert("Sign Up Error", errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [username, email, password, agreeToTerms, router]);

  return (
    <ThemedView style={{ flex: 1, backgroundColor: AppColors.primaryGreen }}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            paddingHorizontal: 24,
            paddingTop: 60,
            marginBottom: 32,
            alignItems: "center",
          }}
        >
          <TouchableOpacity
            onPress={handleBack}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ThemedText
              style={{ fontSize: 20, fontWeight: "600", color: "#fff" }}
            >
              ←
            </ThemedText>
          </TouchableOpacity>
        </View>

        <View style={{ flex: 1, justifyContent: "space-between" }}>
          {/* Title Section */}
          <View>
            <View style={{ paddingHorizontal: 24, marginBottom: 32 }}>
              <ThemedText
                style={{
                  fontSize: 32,
                  fontWeight: "700",
                  color: "#fff",
                  marginBottom: 8,
                }}
              >
                Let&apos;s
              </ThemedText>
              <ThemedText
                style={{
                  fontSize: 32,
                  fontWeight: "700",
                  color: "#fff",
                  marginBottom: 4,
                }}
              >
                Get Started
              </ThemedText>
              <ThemedText
                style={{
                  fontSize: 14,
                  color: "rgba(255, 255, 255, 0.8)",
                }}
              >
                Create an account to manage your finances
              </ThemedText>
            </View>

            {/* Form Fields */}
            <View style={{ paddingHorizontal: 24, gap: 20 }}>
              {/* Username Field */}
              <View>
                <ThemedText
                  style={{
                    fontSize: 13,
                    fontWeight: "500",
                    color: "#fff",
                    marginBottom: 8,
                  }}
                >
                  Username
                </ThemedText>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: "#fff",
                    borderRadius: 12,
                    paddingHorizontal: 12,
                  }}
                >
                  <Text style={{ fontSize: 20, marginRight: 8 }}>👤</Text>
                  <TextInput
                    placeholder="Enter your name"
                    value={username}
                    onChangeText={setUsername}
                    style={{
                      flex: 1,
                      paddingVertical: 12,
                      fontSize: 16,
                      color: "#000",
                    }}
                    placeholderTextColor="#999"
                  />
                </View>
              </View>

              {/* Email Field */}
              <View>
                <ThemedText
                  style={{
                    fontSize: 13,
                    fontWeight: "500",
                    color: "#fff",
                    marginBottom: 8,
                  }}
                >
                  Email
                </ThemedText>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: "#fff",
                    borderRadius: 12,
                    paddingHorizontal: 12,
                  }}
                >
                  <Text style={{ fontSize: 20, marginRight: 8 }}>✉️</Text>
                  <TextInput
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={{
                      flex: 1,
                      paddingVertical: 12,
                      fontSize: 16,
                      color: "#000",
                    }}
                    placeholderTextColor="#999"
                  />
                </View>
              </View>

              {/* Password Field */}
              <View>
                <ThemedText
                  style={{
                    fontSize: 13,
                    fontWeight: "500",
                    color: "#fff",
                    marginBottom: 8,
                  }}
                >
                  Password
                </ThemedText>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: "#fff",
                    borderRadius: 12,
                    paddingHorizontal: 12,
                  }}
                >
                  <Text style={{ fontSize: 20, marginRight: 8 }}>🔒</Text>
                  <TextInput
                    placeholder="Enter your password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    style={{
                      flex: 1,
                      paddingVertical: 12,
                      fontSize: 16,
                      color: "#000",
                    }}
                    placeholderTextColor="#999"
                  />
                </View>
              </View>

              {/* Terms and Conditions */}
              <TouchableOpacity
                onPress={() => setAgreeToTerms(!agreeToTerms)}
                style={{
                  flexDirection: "row",
                  alignItems: "flex-start",
                  gap: 12,
                }}
              >
                <View
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 4,
                    backgroundColor: agreeToTerms
                      ? "#fff"
                      : "rgba(255, 255, 255, 0.6)",
                    justifyContent: "center",
                    alignItems: "center",
                    marginTop: 2,
                  }}
                >
                  {agreeToTerms && (
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: "bold",
                        color: AppColors.primaryGreen,
                      }}
                    >
                      ✓
                    </Text>
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 12,
                      color: "rgba(255, 255, 255, 0.8)",
                      lineHeight: 18,
                    }}
                  >
                    By signing up you agree to our{" "}
                    <Text
                      style={{
                        color: "#fff",
                        textDecorationLine: "underline",
                        fontWeight: "600",
                      }}
                    >
                      Terms of Service
                    </Text>{" "}
                    and{" "}
                    <Text
                      style={{
                        color: "#fff",
                        textDecorationLine: "underline",
                        fontWeight: "600",
                      }}
                    >
                      Privacy Policy
                    </Text>
                  </Text>
                </View>
              </TouchableOpacity>

              {/* Sign Up Button */}
              <TouchableOpacity
                onPress={signUpUser}
                disabled={isLoading || !agreeToTerms}
                style={{
                  height: 50,
                  borderRadius: 25,
                  backgroundColor: AppColors.darkGreen,
                  justifyContent: "center",
                  alignItems: "center",
                  opacity: agreeToTerms ? 1 : 0.6,
                  marginTop: 12,
                }}
              >
                {isLoading ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <ThemedText
                    style={{
                      fontSize: 18,
                      fontWeight: "600",
                      color: "#fff",
                    }}
                  >
                    Sign Up
                  </ThemedText>
                )}
              </TouchableOpacity>

              {/* Login Link */}
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "center",
                  gap: 4,
                  marginTop: 12,
                }}
              >
                <ThemedText
                  style={{
                    fontSize: 14,
                    color: "rgba(255, 255, 255, 0.8)",
                  }}
                >
                  Already have an account?
                </ThemedText>
                <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
                  <ThemedText
                    style={{
                      fontSize: 14,
                      fontWeight: "600",
                      color: "#fff",
                    }}
                  >
                    Login
                  </ThemedText>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Bottom spacing */}
        <View style={{ height: Math.max(20, insets.bottom) }} />
      </ScrollView>
    </ThemedView>
  );
}
