import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useEffect, useState, useContext } from "react";
import { Ionicons } from "@expo/vector-icons";
import { ThemeContext } from "../context/ThemeContext";

const BASE_URL = "http://172.168.67.150:8000";

export default function ExpensesScreen() {
  const { theme } = useContext(ThemeContext);

  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [paidBy, setPaidBy] = useState("");

  /* ---------- LOAD ---------- */
  const loadExpenses = async () => {
    const res = await fetch(`${BASE_URL}/expenses`);
    const data = await res.json();
    setExpenses(data);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  /* ---------- ADD ---------- */
  const addExpense = async () => {
    if (!title || !amount || !category || !paidBy) {
      Alert.alert("Fill all fields");
      return;
    }

    await fetch(`${BASE_URL}/expenses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        amount: Number(amount),
        category,
        paid_by: paidBy,
        created_at: new Date().toISOString(),
      }),
    });

    setTitle("");
    setAmount("");
    setCategory("");
    setPaidBy("");
    loadExpenses();
  };

  /* ---------- DELETE ---------- */
  const deleteExpense = async (id) => {
    await fetch(`${BASE_URL}/expenses/${id}`, { method: "DELETE" });
    loadExpenses();
  };

  /* ---------- SPLIT LOGIC ---------- */
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const people = [...new Set(expenses.map((e) => e.paid_by))];
  const share = people.length ? total / people.length : 0;

  const balances = {};
  people.forEach((p) => (balances[p] = 0));
  expenses.forEach((e) => {
    balances[e.paid_by] += e.amount;
  });

  let creditors = [];
  let debtors = [];

  people.forEach((p) => {
    const net = balances[p] - share;
    if (net > 0) creditors.push({ name: p, amount: net });
    if (net < 0) debtors.push({ name: p, amount: -net });
  });

  const settlements = [];
  let i = 0,
    j = 0;

  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(debtors[i].amount, creditors[j].amount);

    settlements.push(
      `${debtors[i].name} pays ${creditors[j].name} ₹${pay.toFixed(2)}`
    );

    debtors[i].amount -= pay;
    creditors[j].amount -= pay;

    if (debtors[i].amount === 0) i++;
    if (creditors[j].amount === 0) j++;
  }

  return (
    <View style={{ flex: 1, padding: 16, backgroundColor: theme.background }}>
      <Text style={{ fontSize: 20, color: theme.text, marginBottom: 8 }}>
        Add Expense
      </Text>

      {/* INPUTS */}
      <TextInput
        placeholder="Title"
        placeholderTextColor={theme.subText}
        value={title}
        onChangeText={setTitle}
        style={[input, { color: theme.text, borderColor: theme.accent }]}
      />
      <TextInput
        placeholder="Amount"
        placeholderTextColor={theme.subText}
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={[input, { color: theme.text, borderColor: theme.accent }]}
      />
      <TextInput
        placeholder="Category"
        placeholderTextColor={theme.subText}
        value={category}
        onChangeText={setCategory}
        style={[input, { color: theme.text, borderColor: theme.accent }]}
      />
      <TextInput
        placeholder="Paid by"
        placeholderTextColor={theme.subText}
        value={paidBy}
        onChangeText={setPaidBy}
        style={[input, { color: theme.text, borderColor: theme.accent }]}
      />

      <TouchableOpacity
        style={[button, { backgroundColor: theme.accent }]}
        onPress={addExpense}
      >
        <Text style={{ color: "#fff" }}>Add</Text>
      </TouchableOpacity>

      {/* EXPENSE LIST */}
      <FlatList
        data={expenses}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <View
            style={[
              card,
              { backgroundColor: theme.card, borderColor: theme.accent },
            ]}
          >
            <Text style={{ color: theme.text }}>
              {item.title} – ₹{item.amount} ({item.paid_by})
            </Text>
            <TouchableOpacity onPress={() => deleteExpense(item.id)}>
              <Ionicons name="trash" size={18} color="red" />
            </TouchableOpacity>
          </View>
        )}
      />

      {/* SETTLEMENTS */}
      {settlements.length > 0 && (
        <>
          <Text
            style={{ fontSize: 18, marginTop: 16, color: theme.text }}
          >
            Who pays whom
          </Text>

          {settlements.map((s, idx) => (
            <View
              key={idx}
              style={[
                settleCard,
                { backgroundColor: theme.card, borderColor: theme.accent },
              ]}
            >
              <Text style={{ color: theme.text }}>{s}</Text>
            </View>
          ))}
        </>
      )}
    </View>
  );
}

/* ---------- STYLES ---------- */
const input = {
  borderWidth: 1,
  borderRadius: 14,
  padding: 8,
  marginBottom: 6,
};

const button = {
  padding: 10,
  alignItems: "center",
  borderRadius: 14,
  marginBottom: 10,
};

const card = {
  flexDirection: "row",
  justifyContent: "space-between",
  borderWidth: 1,
  padding: 8,
  borderRadius: 10,
  marginBottom: 6,
};

const settleCard = {
  borderWidth: 1,
  padding: 8,
  borderRadius: 10,
  marginTop: 6,
};
