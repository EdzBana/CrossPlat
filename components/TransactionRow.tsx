import { AppColors } from "@/constants/Colors";
import { Transaction } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface Props {
  transaction: Transaction;
}

export default function TransactionRow({ transaction }: Props) {
  const getIconForCategory = (category: string): string => {
    const iconMap: Record<string, string> = {
      utilities: "bulb",
      food: "restaurant",
      transportation: "car",
      entertainment: "musical-notes",
      shopping: "bag",
      health: "heart",
    };
    return iconMap[category.toLowerCase()] || "receipt";
  };

  return (
    <View style={styles.transactionRow}>
      <View style={styles.transactionIcon}>
        <Ionicons
          name={getIconForCategory(transaction.category) as any}
          size={24}
          color="#fff"
        />
      </View>
      <View style={styles.transactionContent}>
        <Text style={styles.transactionTitle}>{transaction.category}</Text>
        <Text style={styles.transactionSubtitle}>
          {transaction.description}
        </Text>
      </View>

      <View style={styles.transactionRight}>
        <Text
          style={[
            styles.transactionAmount,
            transaction.isExpense ? styles.redText : styles.greenText,
          ]}
        >
          {transaction.isExpense ? "-" : ""}₱{transaction.amount.toFixed(2)}
        </Text>
        <Text style={styles.transactionDate}>
          {transaction.created_at.toLocaleDateString()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  transactionRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: AppColors.primaryGreen,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: "#FF9500",
    alignItems: "center",
    justifyContent: "center",
  },
  transactionContent: {
    flex: 1,
    marginLeft: 12,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  transactionSubtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
    marginTop: 2,
  },
  transactionRight: {
    alignItems: "flex-end",
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: "600",
  },
  transactionDate: {
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
    marginTop: 2,
  },
  greenText: {
    color: "#34C759",
  },
  redText: {
    color: "#FF3B30",
  },
});
