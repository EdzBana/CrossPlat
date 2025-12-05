import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { AppColors } from "@/constants/Colors";
import { auth } from "@/services/firebase";
import { useRouter } from "expo-router";
import { updatePassword, updateProfile } from "firebase/auth";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ProfileSettingsScreen() {
  const router = useRouter();
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const saveChanges = async () => {
    const user = auth.currentUser;

    if (!user) {
      Alert.alert("Settings", "No user logged in");
      return;
    }

    // Validate inputs
    if (!newUsername.trim() && !newPassword.trim()) {
      Alert.alert("Settings", "Please enter at least one field to update");
      return;
    }

    if (newPassword.trim()) {
      if (newPassword.length < 6) {
        Alert.alert("Settings", "Password must be at least 6 characters");
        return;
      }

      if (newPassword !== confirmPassword) {
        Alert.alert("Settings", "Passwords do not match");
        return;
      }
    }

    setIsLoading(true);

    try {
      // Update username (display name)
      if (newUsername.trim()) {
        await updateProfile(user, {
          displayName: newUsername,
        });
      }

      // Update password
      if (newPassword.trim()) {
        await updatePassword(user, newPassword);
      }

      const message =
        newUsername.trim() && newPassword.trim()
          ? "Username and password updated successfully"
          : newUsername.trim()
          ? "Username updated successfully"
          : "Password updated successfully";

      Alert.alert("Settings", message);
      setNewUsername("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error: any) {
      const errorMsg = error?.message || "Failed to update profile";
      Alert.alert(
        "Settings",
        errorMsg.includes("auth/requires-recent-login")
          ? `${errorMsg}\n\nYou may need to re-login for this operation.`
          : errorMsg
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ThemedView style={{ flex: 1, backgroundColor: AppColors.backgroundColor }}>
      <View style={{ flex: 1 }}>
        {/* Header */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 20,
            paddingTop: 20,
            marginBottom: 16,
          }}
        >
          <Text
            style={{
              fontSize: 40,
              fontWeight: "700",
              color: AppColors.customBlack,
            }}
          >
            Profile
          </Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text
              style={{
                fontSize: 24,
                fontWeight: "600",
                color: AppColors.customBlack,
              }}
            >
              ←
            </Text>
          </TouchableOpacity>
        </View>

        <Text
          style={{
            fontSize: 40,
            fontWeight: "700",
            color: AppColors.customBlack,
            paddingHorizontal: 20,
            marginBottom: 24,
          }}
        >
          Settings
        </Text>

        <ScrollView
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Change Username Section */}
          <View style={{ marginHorizontal: 20, marginBottom: 32 }}>
            <ThemedText
              style={{
                fontSize: 24,
                fontWeight: "700",
                color: AppColors.customBlack,
                marginBottom: 12,
              }}
            >
              Change Username
            </ThemedText>
            <TextInput
              placeholder="New Username"
              value={newUsername}
              onChangeText={setNewUsername}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 14,
                backgroundColor: "#fff",
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "rgba(0, 0, 0, 0.2)",
                fontSize: 16,
                color: "#000",
              }}
              placeholderTextColor="#999"
            />
          </View>

          {/* Change Password Section */}
          <View style={{ marginHorizontal: 20, marginBottom: 200 }}>
            <ThemedText
              style={{
                fontSize: 24,
                fontWeight: "700",
                color: AppColors.customBlack,
                marginBottom: 12,
              }}
            >
              Change Password
            </ThemedText>

            <TextInput
              placeholder="New Password"
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry
              style={{
                paddingHorizontal: 16,
                paddingVertical: 14,
                backgroundColor: "#fff",
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "rgba(0, 0, 0, 0.2)",
                fontSize: 16,
                color: "#000",
                marginBottom: 12,
              }}
              placeholderTextColor="#999"
            />

            <TextInput
              placeholder="Confirm Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              style={{
                paddingHorizontal: 16,
                paddingVertical: 14,
                backgroundColor: "#fff",
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "rgba(0, 0, 0, 0.2)",
                fontSize: 16,
                color: "#000",
              }}
              placeholderTextColor="#999"
            />
          </View>
        </ScrollView>

        {/* Save Changes Button */}
        <View
          style={{
            paddingHorizontal: 20,
            paddingBottom: 24,
          }}
        >
          <TouchableOpacity
            onPress={saveChanges}
            disabled={isLoading}
            style={{
              height: 56,
              borderRadius: 16,
              backgroundColor: AppColors.darkGreen,
              justifyContent: "center",
              alignItems: "center",
              opacity: isLoading ? 0.6 : 1,
            }}
          >
            {isLoading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={{ fontSize: 20, fontWeight: "600", color: "#fff" }}>
                Save Changes
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </ThemedView>
  );
}
