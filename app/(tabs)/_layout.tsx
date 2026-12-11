import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Platform, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { HapticTab } from "@/components/haptic-tab";
import { palette } from "@/components/faliz-ui";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Platform.OS === "web" ? 10 : Math.max(insets.bottom, 8);
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: palette.cyan, tabBarInactiveTintColor: palette.muted, tabBarButton: HapticTab, tabBarStyle: Platform.OS === "web" ? { display: "none" } : [styles.bar, { height: 62 + bottomPadding, paddingBottom: bottomPadding }], tabBarLabelStyle: styles.label }}>
    <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color as string} /> }} />
    <Tabs.Screen name="library" options={{ title: "Library", tabBarIcon: ({ color, size }) => <Ionicons name="disc-outline" size={size} color={color as string} /> }} />
    <Tabs.Screen name="playlists" options={{ title: "Playlists", tabBarIcon: ({ color, size }) => <Ionicons name="albums-outline" size={size} color={color as string} /> }} />
    <Tabs.Screen name="settings" options={{ title: "Settings", tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" size={size} color={color as string} /> }} />
  </Tabs>;
}
const styles = StyleSheet.create({ bar: { backgroundColor: "rgba(13,9,21,0.98)", borderTopColor: "rgba(255,255,255,0.1)", borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 8 }, label: { fontSize: 10, fontWeight: "700" } });
