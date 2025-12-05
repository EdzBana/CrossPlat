/**
 * LandingView.tsx
 *
 * Created by STUDENT on 9/18/25
 * Converted from Swift to TypeScript/React Native
 */

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { AppColors } from "@/constants/Colors";
import { useRouter } from "expo-router";
import { Image, ScrollView, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function LandingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleSignIn = () => {
    router.push("/(auth)/login");
  };

  const handleGetStarted = () => {
    router.push("/(auth)/signup");
  };

  return (
    <ThemedView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView
        scrollEnabled={false}
        contentContainerStyle={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with logo and sign in */}
        <View
          style={{
            paddingHorizontal: 24,
            paddingTop: 60,
            paddingBottom: 16,
            backgroundColor: "#fff",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          {/* Logo Image */}
          <Image
            source={require("@/assets/images/logo.png")}
            style={{
              width: 140,
              height: 80,
              resizeMode: "contain",
            }}
          />

          {/* Sign In Button */}
          <TouchableOpacity onPress={handleSignIn}>
            <ThemedText
              style={{
                fontSize: 25,
                fontWeight: "300",
                color: AppColors.customBlack,
              }}
            >
              Sign In
            </ThemedText>
          </TouchableOpacity>
        </View>

        {/* Main image section */}
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#fff",
            paddingVertical: 20,
          }}
        >
          <Image
            source={require("@/assets/images/landing.jpg")}
            style={{
              width: "100%",
              height: "100%",
              resizeMode: "cover",
            }}
          />
        </View>

        {/* Bottom section with CTA */}
        <View
          style={{
            backgroundColor: AppColors.darkGreen,
            paddingVertical: 40,
            paddingHorizontal: 24,
            paddingBottom: Math.max(40, insets.bottom + 10),
          }}
        >
          <ThemedText
            style={{
              fontSize: 32,
              fontWeight: "700",
              color: "#fff",
              textAlign: "center",
              marginBottom: 24,
              lineHeight: 40,
            }}
          >
            Manage your{"\n"}finances efficiently
          </ThemedText>

          <TouchableOpacity
            onPress={handleGetStarted}
            style={{
              height: 56,
              borderRadius: 28,
              backgroundColor: "#fff",
              justifyContent: "center",
              alignItems: "center",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 8,
              elevation: 5,
            }}
          >
            <ThemedText
              style={{
                fontSize: 18,
                fontWeight: "700",
                color: AppColors.darkGreen,
              }}
            >
              Get Started
            </ThemedText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ThemedView>
  );
}
