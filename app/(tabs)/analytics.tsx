import { AppColors } from "@/constants/Colors";
import { getTransactions } from "@/services/firebaseService";
import { CategorySummary, SpendingData, Transaction as Tx } from "@/types";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { LineChart } from "react-native-chart-kit";

type TimeRange = "daily" | "weekly" | "monthly";

function startOfPeriod(d: Date, range: TimeRange): Date {
  const dt = new Date(d);
  dt.setHours(0, 0, 0, 0);
  if (range === "daily") return dt;
  if (range === "weekly") {
    const day = dt.getDay();
    const diff = (day + 6) % 7; // make Monday as first day
    dt.setDate(dt.getDate() - diff);
    return dt;
  }
  // monthly
  dt.setDate(1);
  return dt;
}

function formatLabel(d: Date, range: TimeRange) {
  if (range === "daily")
    return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  if (range === "weekly") {
    const end = new Date(d);
    end.setDate(d.getDate() + 6);
    return `${d.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    })} - ${end.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    })}`;
  }
  // monthly
  return d.toLocaleDateString(undefined, { month: "short", year: "numeric" });
}

function useAnalytics(initialRange: TimeRange = "monthly") {
  const [transactions, setTransactions] = useState<Tx[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRange, setSelectedRange] = useState<TimeRange>(initialRange);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const tx = await getTransactions(500);
        if (!mounted) return;
        setTransactions(tx);
      } catch (err) {
        console.warn("Failed to load transactions for analytics", err);
        if (mounted) setTransactions([]);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const chartData = useMemo(() => {
    // group expenses only
    const groups = new Map<string, { date: Date; total: number }>();

    transactions.forEach((t) => {
      if (!t.isExpense) return; // only spending
      const periodStart = startOfPeriod(new Date(t.created_at), selectedRange);
      const key = periodStart.toISOString();
      const existing = groups.get(key);
      const value = Math.abs(Number(t.amount) || 0);
      if (existing) existing.total += value;
      else groups.set(key, { date: periodStart, total: value });
    });

    const arr: SpendingData[] = Array.from(groups.values())
      .map((g) => ({
        id: g.date.toISOString(),
        date: g.date,
        total: Number(g.total),
      }))
      .sort((a, b) => a.date.getTime() - b.date.getTime());

    return arr;
  }, [transactions, selectedRange]);

  const topCategories = useMemo(() => {
    const map = new Map<string, number>();
    transactions.forEach((t) => {
      if (!t.isExpense) return;
      const cat = t.category || "General";
      map.set(cat, (map.get(cat) || 0) + Math.abs(Number(t.amount) || 0));
    });

    const arr: CategorySummary[] = Array.from(map.entries())
      .map(([name, total], idx) => ({ id: String(idx), name, total }))
      .sort((a, b) => b.total - a.total);

    return arr;
  }, [transactions]);

  return { chartData, topCategories, loading, selectedRange, setSelectedRange };
}

export default function AnalyticsScreen() {
  const { chartData, topCategories, loading, selectedRange, setSelectedRange } =
    useAnalytics("monthly");
  const width = Math.min(Dimensions.get("window").width - 32, 800);

  const labels = chartData.map((c) => formatLabel(c.date, selectedRange));
  const dataPoints = chartData.map((c) => Number(c.total.toFixed(2)));

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: AppColors.backgroundColor }}
      contentContainerStyle={{ paddingBottom: 40 }}
    >
      <View style={{ paddingHorizontal: 16 }}>
        <Text
          style={{
            fontSize: 24,
            fontWeight: "700",
            color: AppColors.darkGreen,
            paddingTop: 24,
            marginBottom: 12,
          }}
        >
          Spending Analytics
        </Text>

        {/* Range selector */}
        <View
          style={{
            flexDirection: "row",
            backgroundColor: "#eee",
            borderRadius: 8,
            padding: 4,
            marginBottom: 16,
          }}
        >
          {(["daily", "weekly", "monthly"] as TimeRange[]).map((r) => (
            <TouchableOpacity
              key={r}
              onPress={() => setSelectedRange(r)}
              style={{
                flex: 1,
                paddingVertical: 8,
                alignItems: "center",
                borderRadius: 6,
                backgroundColor:
                  selectedRange === r ? AppColors.primaryGreen : "transparent",
              }}
            >
              <Text
                style={{
                  color: selectedRange === r ? "#fff" : AppColors.darkGreen,
                  fontWeight: selectedRange === r ? "700" : "600",
                }}
              >
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Chart */}
        {loading ? (
          <ActivityIndicator style={{ marginTop: 24 }} />
        ) : chartData.length === 0 ? (
          <Text style={{ color: "#666", padding: 12 }}>No data available</Text>
        ) : (
          <View
            style={{
              backgroundColor: "#fff",
              borderRadius: 12,
              padding: 8,
              marginBottom: 16,
              shadowColor: "#000",
              shadowOpacity: 0.03,
              shadowRadius: 4,
            }}
          >
            <LineChart
              data={{ labels, datasets: [{ data: dataPoints }] }}
              width={width}
              height={220}
              yAxisLabel="₱"
              yAxisSuffix=""
              chartConfig={{
                backgroundGradientFrom: "#fff",
                backgroundGradientTo: "#fff",
                decimalPlaces: 2,
                color: (opacity = 1) => `rgba(88,176,156, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(0,0,0, ${opacity * 0.7})`,
                propsForDots: {
                  r: "4",
                  strokeWidth: "2",
                  stroke: AppColors.darkGreen,
                },
              }}
              bezier
              style={{ borderRadius: 12 }}
            />
          </View>
        )}

        <View
          style={{ height: 1, backgroundColor: "#eee", marginVertical: 12 }}
        />

        <Text
          style={{
            fontSize: 18,
            fontWeight: "600",
            color: AppColors.darkGreen,
            marginBottom: 8,
          }}
        >
          Top Categories
        </Text>

        {topCategories.length === 0 ? (
          <Text style={{ color: "#666" }}>No categories to show</Text>
        ) : (
          topCategories.map((c) => (
            <View
              key={c.id}
              style={{
                backgroundColor: "#fff",
                padding: 12,
                borderRadius: 12,
                marginBottom: 10,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text style={{ color: AppColors.customBlack }}>{c.name}</Text>
              <Text
                style={{ color: AppColors.primaryGreen, fontWeight: "700" }}
              >
                ₱{c.total.toFixed(2)}
              </Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}
