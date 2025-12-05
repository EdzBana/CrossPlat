import ProfileMenuItem from "@/components/ProfileMenuItem";
import { ThemedView } from "@/components/themed-view";
import { AppColors } from "@/constants/Colors";
import { auth } from "@/services/firebase";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
  const router = useRouter();
  const [logoutError, setLogoutError] = useState<string | null>(null);

  const user = auth.currentUser;
  const displayName = user?.displayName || user?.email || "User";

  const handleLogout = async () => {
    try {
      await auth.signOut();
      router.replace("/(auth)/login");
    } catch (err: any) {
      const message = err?.message || "Failed to log out";
      setLogoutError(message);
      Alert.alert("Logout Error", message);
    }
  };

  return (
    <ThemedView style={{ flex: 1, backgroundColor: AppColors.backgroundColor }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
          <Text
            style={{
              fontSize: 48,
              fontWeight: "700",
              color: AppColors.customBlack,
              marginBottom: 8,
            }}
          >
            Profile
          </Text>

          <View style={{ marginTop: 32 }}>
            <View
              style={{
                padding: 24,
                borderRadius: 20,
                backgroundColor: AppColors.darkGreen,
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text
                  style={{
                    fontSize: 32,
                    fontWeight: "700",
                    color: "#fff",
                    marginRight: 8,
                  }}
                >{`Hello, ${displayName}!`}</Text>
                <Text style={{ fontSize: 32 }}>👋</Text>
              </View>
            </View>

            <View style={{ marginTop: 24 }}>
              <View
                style={{
                  backgroundColor: "transparent",
                  borderRadius: 12,
                  overflow: "hidden",
                }}
              >
                <ProfileMenuItem
                  title="Transaction History"
                  action={() => router.push("/transaction-history")}
                />

                <View
                  style={{
                    height: 1,
                    backgroundColor: "rgba(0,0,0,0.06)",
                    marginLeft: 20,
                  }}
                />

                <ProfileMenuItem
                  title="Settings"
                  action={() => router.push("/profile-settings")}
                />
              </View>
            </View>

            <View style={{ marginTop: 40 }} />

            <TouchableOpacity
              onPress={handleLogout}
              style={{
                backgroundColor: AppColors.darkGreen,
                paddingVertical: 18,
                borderRadius: 16,
                alignItems: "center",
                marginHorizontal: 0,
              }}
            >
              <Text style={{ color: "#fff", fontSize: 20, fontWeight: "600" }}>
                Logout
              </Text>
            </TouchableOpacity>

            {logoutError ? (
              <Text style={{ color: "red", fontSize: 12, marginTop: 8 }}>
                {logoutError}
              </Text>
            ) : null}

            <View style={{ height: 100 }} />
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}
