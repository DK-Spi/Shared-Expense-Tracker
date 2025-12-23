import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";

import HomeScreen from "./src/screens/HomeScreen";
import ExpensesScreen from "./src/screens/ExpensesScreen";
import AnalyticsScreen from "./src/screens/AnalyticsScreen";

import { ThemeProvider, ThemeContext } from "./src/context/ThemeContext";
import { useContext } from "react";

const Tab = createBottomTabNavigator();

/* ---------- TABS WITH THEME ---------- */
function Tabs() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: theme.background,
        },
        headerTitleStyle: {
          color: theme.text,
        },
        tabBarStyle: {
          backgroundColor: theme.background,
        },
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.subText,

        /* 🔥 GLOBAL TOGGLE BUTTON 🔥 */
        headerRight: () => (
          <TouchableOpacity
            onPress={toggleTheme}
            style={{ marginRight: 16 }}
          >
            <Ionicons
              name={theme.mode === "light" ? "moon" : "sunny"}
              size={22}
              color={theme.accent}
            />
          </TouchableOpacity>
        ),

        tabBarIcon: ({ color, size }) => {
          let icon;
          if (route.name === "Home") icon = "home";
          else if (route.name === "Expenses") icon = "wallet";
          else if (route.name === "Analytics") icon = "bar-chart";
          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Expenses" component={ExpensesScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
    </Tab.Navigator>
  );
}

/* ---------- APP ROOT ---------- */
export default function App() {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <Tabs />
      </NavigationContainer>
    </ThemeProvider>
  );
}
