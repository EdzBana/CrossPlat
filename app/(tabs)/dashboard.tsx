import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BudgetCard from "../../components/BudgetCard";
import TransactionRow from "../../components/TransactionRow";
import { AppColors } from "../../constants/Colors";
import { useBudget } from "../../hooks/useBudget";
import { useTransactions } from "../../hooks/useTransactions";

export default function DashboardScreen() {
  const router = useRouter();
  const { budget, loading: budgetLoading } = useBudget();
  const { transactions, loading: txLoading } = useTransactions(5);
  const [showTargetModal, setShowTargetModal] = useState(false);

  const remainingBalance = budget ? budget.budget_base - budget.expenses : 0;
  const consumedBudget =
    budget && budget.budget_base > 0 ? budget.expenses / budget.budget_base : 0;

  if (budgetLoading || txLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={AppColors.primaryGreen} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Dashboard</Text>
            <Text style={styles.headerSubtitle}>Welcome Back!</Text>
          </View>
        </View>

        {/* Budget Card */}
        {budget && budget.budget_base > 0 ? (
          <BudgetCard
            budget={budget}
            onSetTarget={() => setShowTargetModal(true)}
          />
        ) : (
          <View style={styles.emptyBudgetCard}>
            <Text style={styles.emptyBudgetText}>No budget set yet</Text>
            <Text style={styles.emptyBudgetSubtext}>
              Add a budget to get started tracking your expenses.
            </Text>
          </View>
        )}

        {/* Recent Transactions */}
        <View style={styles.transactionsSection}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>

          {transactions.length === 0 ? (
            <Text style={styles.emptyTransactions}>
              No recent transactions.
            </Text>
          ) : (
            transactions.map((tx) => (
              <TransactionRow key={tx.id} transaction={tx} />
            ))
          )}
        </View>
      </ScrollView>

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/transaction")}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.backgroundColor,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: AppColors.backgroundColor,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: AppColors.customBlack,
  },
  headerSubtitle: {
    fontSize: 18,
    color: "#999",
    marginTop: 4,
  },
  emptyBudgetCard: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    backgroundColor: AppColors.primaryGreen,
    borderRadius: 16,
    alignItems: "center",
  },
  emptyBudgetText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  emptyBudgetSubtext: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    marginTop: 8,
    textAlign: "center",
  },
  transactionsSection: {
    padding: 20,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: AppColors.customBlack,
    marginBottom: 16,
  },
  emptyTransactions: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
    marginTop: 20,
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 80,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: AppColors.darkGreen,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});
