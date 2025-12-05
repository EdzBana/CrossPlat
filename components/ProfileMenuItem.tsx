import { AppColors } from "@/constants/Colors";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type ProfileMenuItemProps = {
  title: string;
  action: () => void;
  testID?: string;
};

export default function ProfileMenuItem({
  title,
  action,
  testID,
}: ProfileMenuItemProps) {
  return (
    <TouchableOpacity onPress={action} testID={testID} activeOpacity={0.7}>
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.chevron}>›</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 20,
    paddingHorizontal: 0,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: AppColors.customBlack,
  },
  chevron: {
    fontSize: 20,
    color: AppColors.customBlack,
  },
});
