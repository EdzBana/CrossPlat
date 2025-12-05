import { ThemedView } from "@/components/themed-view";
import { AppColors } from "@/constants/Colors";
import { auth, db } from "@/services/firebase";
import { Transaction } from "@/types";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { collection, getDocs, orderBy, query, where } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function TransactionHistoryScreen() {
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [showingFilter, setShowingFilter] = useState(false);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const user = auth.currentUser;
      if (!user) {
        setIsLoading(false);
        return;
      }

      const q = query(
        collection(db, "transactions"),
        where("user_id", "==", user.uid),
        orderBy("created_at", "desc")
      );

      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => {
        const docData = doc.data();
        return {
          id: doc.id,
          user_id: docData.user_id,
          amount: docData.amount,
          category: docData.category || "General",
          description: docData.description,
          isExpense: docData.isExpense,
          created_at: docData.created_at?.toDate() || new Date(),
          startDate: docData.startDate?.toDate(),
          endDate: docData.endDate?.toDate(),
        } as Transaction;
      });

      setTransactions(data);
    } catch (error) {
      console.warn("Error fetching transactions:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  };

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

  const filteredTransactions = searchText.trim()
    ? transactions.filter(
        (t) =>
          t.category.toLowerCase().includes(searchText.toLowerCase()) ||
          t.description.toLowerCase().includes(searchText.toLowerCase())
      )
    : transactions;

  const groupedTransactions = filteredTransactions.reduce(
    (acc, transaction) => {
      const dateKey = formatDate(new Date(transaction.created_at));
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(transaction);
      return acc;
    },
    {} as Record<string, Transaction[]>
  );

  const groupedKeys = Object.keys(groupedTransactions).sort((a, b) => {
    return new Date(b).getTime() - new Date(a).getTime();
  });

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
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              fontSize: 40,
              fontWeight: "700",
              color: AppColors.customBlack,
            }}
          >
            Transaction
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

        {/* Title */}
        <Text
          style={{
            fontSize: 40,
            fontWeight: "700",
            color: AppColors.customBlack,
            paddingHorizontal: 20,
            marginBottom: 24,
          }}
        >
          History
        </Text>

        {/* Search + Filter */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            paddingHorizontal: 20,
            marginBottom: 16,
          }}
        >
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              alignItems: "center",
              paddingHorizontal: 12,
              paddingVertical: 12,
              backgroundColor: "#fff",
              borderRadius: 12,
              gap: 8,
            }}
          >
            <Ionicons name="search" size={20} color="#999" />
            <TextInput
              placeholder="Search"
              value={searchText}
              onChangeText={setSearchText}
              style={{
                flex: 1,
                fontSize: 16,
                color: AppColors.customBlack,
              }}
              placeholderTextColor="#999"
            />
          </View>

          <TouchableOpacity onPress={() => setShowingFilter(!showingFilter)}>
            <Ionicons name="options" size={24} color={AppColors.customBlack} />
          </TouchableOpacity>
        </View>

        {/* Content */}
        {isLoading ? (
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <ActivityIndicator size="large" color={AppColors.primaryGreen} />
          </View>
        ) : filteredTransactions.length === 0 ? (
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <Text style={{ fontSize: 18, color: "#999" }}>
              No transactions found
            </Text>
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          >
            {groupedKeys.map((dateKey) => (
              <View key={dateKey}>
                {/* Date Header */}
                <Text
                  style={{
                    fontSize: 14,
                    color: "#999",
                    paddingHorizontal: 20,
                    paddingVertical: 12,
                    backgroundColor: AppColors.backgroundColor,
                  }}
                >
                  {dateKey}
                </Text>

                {/* Transactions for this date */}
                <View style={{ gap: 0 }}>
                  {groupedTransactions[dateKey].map((transaction) => (
                    <View
                      key={transaction.id}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        backgroundColor: AppColors.primaryGreen,
                        marginHorizontal: 20,
                        marginBottom: 8,
                        paddingHorizontal: 12,
                        paddingVertical: 12,
                        borderRadius: 12,
                      }}
                    >
                      {/* Icon */}
                      <View
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 8,
                          backgroundColor: "#FF9500",
                          justifyContent: "center",
                          alignItems: "center",
                          marginRight: 12,
                        }}
                      >
                        <Ionicons
                          name={getIconForCategory(transaction.category) as any}
                          size={22}
                          color="#fff"
                        />
                      </View>

                      {/* Content */}
                      <View style={{ flex: 1 }}>
                        <Text
                          style={{
                            fontSize: 16,
                            fontWeight: "600",
                            color: "#fff",
                          }}
                        >
                          {transaction.category}
                        </Text>
                        <Text
                          style={{
                            fontSize: 14,
                            color: "rgba(255,255,255,0.7)",
                            marginTop: 2,
                          }}
                        >
                          {transaction.description}
                        </Text>
                      </View>

                      {/* Right side (amount + date) */}
                      <View style={{ alignItems: "flex-end" }}>
                        <Text
                          style={{
                            fontSize: 16,
                            fontWeight: "600",
                            color: transaction.isExpense
                              ? "#FF3B30"
                              : "#34C759",
                          }}
                        >
                          {transaction.isExpense ? "-" : ""}₱
                          {transaction.amount.toFixed(2)}
                        </Text>
                        <Text
                          style={{
                            fontSize: 12,
                            color: "rgba(255,255,255,0.7)",
                            marginTop: 2,
                          }}
                        >
                          {new Date(transaction.created_at).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </Text>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </ScrollView>
        )}
      </View>
    </ThemedView>
  );
}
