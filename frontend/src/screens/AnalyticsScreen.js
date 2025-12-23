import { View, Text, ScrollView } from "react-native";
import { useEffect, useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const BASE_URL = "http://172.168.67.150:8000";

export default function AnalyticsScreen() {
  const { theme } = useContext(ThemeContext);
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetch(`${BASE_URL}/expenses`)
      .then((res) => res.json())
      .then(setExpenses);
  }, []);

  if (expenses.length === 0) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: theme.background,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ color: theme.subText }}>
          No data to analyze yet
        </Text>
      </View>
    );
  }

  // ---- BASIC METRICS ----
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const avg = total / expenses.length;

  // Highest spender
  const spentBy = {};
  expenses.forEach((e) => {
    spentBy[e.paid_by] = (spentBy[e.paid_by] || 0) + e.amount;
  });

  const topSpender = Object.entries(spentBy).sort(
    (a, b) => b[1] - a[1]
  )[0];

  // Category totals
  const byCategory = {};
  expenses.forEach((e) => {
    byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
  });

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentContainerStyle={{ padding: 20 }}
    >
      <Text style={{ fontSize: 26, color: theme.text, marginBottom: 6 }}>
        Analytics
      </Text>

      <Text style={{ color: theme.subText, marginBottom: 20 }}>
        Spending insights
      </Text>

      {/* SUMMARY CARDS */}
      <View style={card(theme)}>
        <Text style={label(theme)}>Total Spent</Text>
        <Text style={value(theme)}>₹{total.toFixed(2)}</Text>
      </View>

      <View style={card(theme)}>
        <Text style={label(theme)}>Average Expense</Text>
        <Text style={value(theme)}>₹{avg.toFixed(2)}</Text>
      </View>

      <View style={card(theme)}>
        <Text style={label(theme)}>Top Spender</Text>
        <Text style={value(theme)}>
          {topSpender[0]} (₹{topSpender[1].toFixed(2)})
        </Text>
      </View>

      {/* CATEGORY BREAKDOWN */}
      <Text
        style={{
          fontSize: 18,
          color: theme.text,
          marginTop: 20,
          marginBottom: 8,
        }}
      >
        By Category
      </Text>

      {Object.entries(byCategory).map(([cat, amt]) => (
        <View key={cat} style={catRow(theme)}>
          <Text style={{ color: theme.text }}>{cat}</Text>
          <Text style={{ color: theme.text }}>
            ₹{amt.toFixed(2)}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

/* ---- STYLES ---- */
const card = (theme) => ({
  backgroundColor: theme.card,
  borderRadius: 16,
  padding: 18,
  marginBottom: 10,
});

const label = (theme) => ({
  color: theme.subText,
  fontSize: 13,
});

const value = (theme) => ({
  color: theme.text,
  fontSize: 22,
  marginTop: 4,
});

const catRow = (theme) => ({
  flexDirection: "row",
  justifyContent: "space-between",
  padding: 12,
  borderRadius: 12,
  backgroundColor: theme.card,
  marginBottom: 6,
});
