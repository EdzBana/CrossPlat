import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { AppColors } from "@/constants/Colors";
import { saveTransaction, updateBudget } from "@/services/firebaseService";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function TransactionScreen() {
  const router = useRouter();
  const [isExpense, setIsExpense] = useState(true);
  const [amount, setAmount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Utilities");
  const [description, setDescription] = useState("");
  const [isBudgetPeriod, setIsBudgetPeriod] = useState(false);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);

  const categories = [
    "Utilities",
    "Food",
    "Transportation",
    "Entertainment",
    "Shopping",
    "Health",
    "Other",
  ];

  const handleStartDateChange = (event: any, date?: Date) => {
    setShowStartDatePicker(false);
    if (date) setStartDate(date);
  };

  const handleEndDateChange = (event: any, date?: Date) => {
    setShowEndDatePicker(false);
    if (date) setEndDate(date);
  };

  const handleSave = async () => {
    if (!amount.trim()) {
      Alert.alert("Error", "Please enter an amount");
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      Alert.alert("Error", "Please enter a valid amount");
      return;
    }

    setIsLoading(true);

    try {
      await saveTransaction({
        isExpense,
        amount: amountNum,
        category: isExpense ? selectedCategory : undefined,
        description: description.trim() || undefined,
        startDate: !isExpense && isBudgetPeriod ? startDate : undefined,
        endDate: !isExpense && isBudgetPeriod ? endDate : undefined,
      });

      await updateBudget({
        isExpense,
        amount: amountNum,
        category: isExpense ? selectedCategory : "General",
        description: description.trim(),
      });

      Alert.alert("Success", "Transaction saved");
      router.back();
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to save transaction");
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
            alignItems: "flex-start",
            paddingHorizontal: 16,
            paddingTop: 16,
            paddingBottom: 24,
          }}
        >
          <View>
            <ThemedText
              style={{
                fontSize: 32,
                fontWeight: "700",
                color: "#000",
                lineHeight: 40,
              }}
            >
              Add{"\n"}Transaction
            </ThemedText>
          </View>
          <TouchableOpacity onPress={() => router.back()}>
            <ThemedText style={{ fontSize: 16, color: "#000" }}>
              Cancel
            </ThemedText>
          </TouchableOpacity>
        </View>

        {/* Expense/Budget Toggle */}
        <View
          style={{
            flexDirection: "row",
            marginHorizontal: 16,
            marginBottom: 24,
            backgroundColor: "rgba(0, 0, 0, 0.1)",
            borderRadius: 24,
            padding: 0,
            overflow: "hidden",
          }}
        >
          <TouchableOpacity
            onPress={() => setIsExpense(true)}
            style={{
              flex: 1,
              height: 50,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: isExpense
                ? AppColors.primaryGreen
                : "transparent",
              borderRadius: isExpense ? 24 : 0,
            }}
          >
            <ThemedText
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: isExpense ? "#fff" : AppColors.primaryGreen,
              }}
            >
              Expense
            </ThemedText>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setIsExpense(false)}
            style={{
              flex: 1,
              height: 50,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: !isExpense
                ? AppColors.primaryGreen
                : "transparent",
              borderRadius: !isExpense ? 24 : 0,
            }}
          >
            <ThemedText
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: !isExpense ? "#fff" : AppColors.primaryGreen,
              }}
            >
              Budget
            </ThemedText>
          </TouchableOpacity>
        </View>

        {/* Scrollable Content */}
        <ScrollView
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Budget Period Toggle */}
          {!isExpense && (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                marginHorizontal: 16,
                marginBottom: 24,
              }}
            >
              <ThemedText
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: AppColors.customBlack,
                }}
              >
                Budget Period
              </ThemedText>
              <Switch
                value={isBudgetPeriod}
                onValueChange={setIsBudgetPeriod}
                trackColor={{ false: "#ccc", true: AppColors.primaryGreen }}
                thumbColor={isBudgetPeriod ? AppColors.darkGreen : "#f4f3f4"}
              />
            </View>
          )}

          {/* Amount Field */}
          <View style={{ marginHorizontal: 16, marginBottom: 24 }}>
            <ThemedText
              style={{
                fontSize: 14,
                fontWeight: "600",
                marginBottom: 8,
                color: AppColors.customBlack,
              }}
            >
              Amount
            </ThemedText>
            <TextInput
              placeholder="₱0.00"
              value={amount}
              onChangeText={setAmount}
              keyboardType="decimal-pad"
              style={{
                fontSize: 20,
                fontWeight: "600",
                color: "#000",
                borderWidth: 2,
                borderColor: AppColors.primaryGreen,
                borderRadius: 12,
                paddingHorizontal: 16,
                paddingVertical: 14,
                backgroundColor: "#f9f9f9",
              }}
              placeholderTextColor="#aaa"
            />
          </View>

          {/* Category Field */}
          {isExpense && (
            <View style={{ marginHorizontal: 16, marginBottom: 24 }}>
              <ThemedText
                style={{
                  fontSize: 14,
                  fontWeight: "600",
                  marginBottom: 8,
                  color: AppColors.customBlack,
                }}
              >
                Category
              </ThemedText>
              <TouchableOpacity
                onPress={() => setShowCategoryMenu(!showCategoryMenu)}
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingHorizontal: 16,
                  paddingVertical: 14,
                  backgroundColor: "#f9f9f9",
                  borderRadius: 12,
                  borderWidth: 2,
                  borderColor: AppColors.primaryGreen,
                }}
              >
                <ThemedText style={{ fontSize: 16, color: "#000" }}>
                  {selectedCategory}
                </ThemedText>
                <Text style={{ fontSize: 18, color: AppColors.primaryGreen }}>
                  ▼
                </Text>
              </TouchableOpacity>

              {showCategoryMenu && (
                <View
                  style={{
                    marginTop: 8,
                    backgroundColor: "#fff",
                    borderWidth: 2,
                    borderColor: AppColors.primaryGreen,
                    borderRadius: 12,
                    overflow: "hidden",
                  }}
                >
                  {categories.map((category) => (
                    <TouchableOpacity
                      key={category}
                      onPress={() => {
                        setSelectedCategory(category);
                        setShowCategoryMenu(false);
                      }}
                      style={{
                        paddingHorizontal: 16,
                        paddingVertical: 12,
                        borderBottomWidth: 1,
                        borderBottomColor: "rgba(0, 0, 0, 0.1)",
                      }}
                    >
                      <ThemedText style={{ fontSize: 16, color: "#000" }}>
                        {category}
                      </ThemedText>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          )}

          {/* Date Pickers */}
          {!isExpense && isBudgetPeriod && (
            <>
              <View style={{ marginHorizontal: 16, marginBottom: 24 }}>
                <ThemedText
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    marginBottom: 8,
                    color: AppColors.customBlack,
                  }}
                >
                  Start Date
                </ThemedText>
                <TouchableOpacity
                  onPress={() => setShowStartDatePicker(true)}
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    backgroundColor: "#f9f9f9",
                    borderRadius: 12,
                    borderWidth: 2,
                    borderColor: AppColors.primaryGreen,
                  }}
                >
                  <ThemedText style={{ fontSize: 16, color: "#000" }}>
                    {startDate.toLocaleDateString()}
                  </ThemedText>
                </TouchableOpacity>
              </View>

              {showStartDatePicker && (
                <DateTimePicker
                  value={startDate}
                  mode="date"
                  display="spinner"
                  onChange={handleStartDateChange}
                />
              )}

              <View style={{ marginHorizontal: 16, marginBottom: 24 }}>
                <ThemedText
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    marginBottom: 8,
                    color: AppColors.customBlack,
                  }}
                >
                  End Date
                </ThemedText>
                <TouchableOpacity
                  onPress={() => setShowEndDatePicker(true)}
                  style={{
                    paddingHorizontal: 16,
                    paddingVertical: 14,
                    backgroundColor: "#f9f9f9",
                    borderRadius: 12,
                    borderWidth: 2,
                    borderColor: AppColors.primaryGreen,
                  }}
                >
                  <ThemedText style={{ fontSize: 16, color: "#000" }}>
                    {endDate.toLocaleDateString()}
                  </ThemedText>
                </TouchableOpacity>
              </View>

              {showEndDatePicker && (
                <DateTimePicker
                  value={endDate}
                  mode="date"
                  display="spinner"
                  onChange={handleEndDateChange}
                />
              )}
            </>
          )}

          {/* Description */}
          <View style={{ marginHorizontal: 16, marginBottom: 24 }}>
            <ThemedText
              style={{
                fontSize: 14,
                fontWeight: "600",
                marginBottom: 8,
                color: AppColors.customBlack,
              }}
            >
              Description (optional)
            </ThemedText>
            <TextInput
              placeholder={isExpense ? "Paid Bill" : "Extra cash"}
              value={description}
              onChangeText={setDescription}
              style={{
                fontSize: 16,
                color: "#000",
                borderWidth: 2,
                borderColor: AppColors.primaryGreen,
                borderRadius: 12,
                paddingHorizontal: 16,
                paddingVertical: 14,
                backgroundColor: "#f9f9f9",
              }}
              placeholderTextColor="#aaa"
              multiline
            />
          </View>
        </ScrollView>

        {/* Save Button */}
        <View
          style={{
            paddingHorizontal: 16,
            paddingBottom: 16,
          }}
        >
          <TouchableOpacity
            onPress={handleSave}
            disabled={isLoading}
            style={{
              height: 56,
              borderRadius: 28,
              backgroundColor: AppColors.darkGreen,
              justifyContent: "center",
              alignItems: "center",
              opacity: isLoading ? 0.6 : 1,
            }}
          >
            <ThemedText
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: "#fff",
              }}
            >
              {isLoading ? "Saving..." : "Save"}
            </ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </ThemedView>
  );
}
