import { AppColors } from "@/constants/Colors";
import { Budget } from "@/types";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface Props {
  budget: Budget;
  onSetTarget?: () => void;
}

export default function BudgetCard({ budget, onSetTarget }: Props) {
  const remainingBalance = budget ? budget.budget_base - budget.expenses : 0;
  const consumedBudget = budget ? budget.expenses / budget.budget_base : 0;

  return (
    <View style={styles.budgetCard}>
      <View style={styles.budgetInfo}>
        <Text style={styles.budgetLabel}>This Period&apos;s Budget:</Text>
        <Text style={styles.budgetAmount}>
          ₱{budget.budget_base.toFixed(2)}
        </Text>

        <View style={styles.budgetDetails}>
          <View>
            <Text style={styles.detailLabel}>Remaining Balance</Text>
            <Text style={[styles.detailAmount, styles.greenText]}>
              ₱{remainingBalance.toFixed(2)}
            </Text>
          </View>
          <View style={styles.detailRight}>
            <Text style={styles.detailLabel}>Expenses</Text>
            <Text style={[styles.detailAmount, styles.redText]}>
              ₱{budget.expenses.toFixed(2)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.progressSection}>
        <Text style={styles.progressTitle}>Consumed Budget</Text>

        <View style={styles.progressBarContainer}>
          <View
            style={[
              styles.progressBar,
              { width: `${Math.min(consumedBudget * 100, 100)}%` },
            ]}
          />
          {budget.savings_target && (
            <View
              style={[
                styles.targetIndicator,
                { left: `${Math.max(0, 100 - budget.savings_target * 100)}%` },
              ]}
            />
          )}
        </View>

        <View style={styles.progressControls}>
          <TouchableOpacity
            style={styles.setTargetButton}
            onPress={onSetTarget}
          >
            <Text style={styles.setTargetText}>Set Target</Text>
          </TouchableOpacity>
          <Text style={styles.percentageText}>
            {(consumedBudget * 100).toFixed(1)}%
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  budgetCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    overflow: "hidden",
  },
  budgetInfo: {
    backgroundColor: AppColors.primaryGreen,
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  budgetLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  budgetAmount: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 8,
  },
  budgetDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  detailLabel: {
    fontSize: 12,
    color: "rgba(255,255,255,0.9)",
  },
  detailAmount: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 4,
  },
  detailRight: {
    alignItems: "flex-end",
  },
  greenText: {
    color: "#34C759",
  },
  redText: {
    color: "#FF3B30",
  },
  progressSection: {
    backgroundColor: AppColors.primaryGreen,
    padding: 20,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
    marginBottom: 12,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 4,
    overflow: "visible",
    position: "relative",
  },
  progressBar: {
    height: "100%",
    backgroundColor: "rgba(255,255,255,0.7)",
    borderRadius: 4,
  },
  targetIndicator: {
    position: "absolute",
    top: -2,
    width: 2,
    height: 12,
    backgroundColor: "#FF3B30",
  },
  progressControls: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  setTargetButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderRadius: 20,
  },
  setTargetText: {
    color: AppColors.primaryGreen,
    fontSize: 14,
    fontWeight: "600",
  },
  percentageText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
});
