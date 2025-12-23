import { View, Text } from "react-native";
import { useEffect, useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const BASE_URL = "http://172.168.67.150:8000";

export default function HomeScreen() {
  const { theme } = useContext(ThemeContext);
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetch(`${BASE_URL}/expenses`)
      .then((res) => res.json())
      .then(setExpenses);
  }, []);

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <View style={{ flex: 1, backgroundColor: theme.background, padding: 20 }}>
      <Text style={{ fontSize: 28, color: theme.text }}>
        Shared Expense Tracker
      </Text>

      <Text style={{ color: theme.subText, marginBottom: 20 }}>
        Track group spending. Split fairly. No confusion.
      </Text>

      <View
        style={{
          backgroundColor: theme.card,
          borderRadius: 16,
          padding: 18,
          marginBottom: 12,
        }}
      >
        <Text style={{ color: theme.subText }}>Total Expenses</Text>
        <Text style={{ fontSize: 24, color: theme.text }}>
          ₹{total.toFixed(2)}
        </Text>
      </View>

      <View
        style={{
          backgroundColor: theme.card,
          borderRadius: 16,
          padding: 18,
        }}
      >
        <Text style={{ color: theme.subText }}>Entries</Text>
        <Text style={{ fontSize: 24, color: theme.text }}>
          {expenses.length}
        </Text>
      </View>

      <View style={{ marginTop: 20 }}>
        <Text style={{ color: theme.subText }}>
          • Add expenses  
          • Mention who paid  
          • App calculates settlements automatically
        </Text>
      </View>
    </View>
  );
}
