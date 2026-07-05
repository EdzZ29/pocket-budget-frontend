import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { ComponentProps } from "react";
import { Platform } from "react-native";

type IoniconName = ComponentProps<typeof Ionicons>["name"];

const ACTIVE = "#1FA85A"; // brand-green-light
const INACTIVE = "#FFFFFF";

/** Always-filled Ionicons renderer; color comes from the focused state. */
const icon =
  (name: IoniconName) =>
  ({ color, size }: { color: string; size: number }) =>
    <Ionicons name={name} size={size} color={color} />;

const TabLayout = () => (
  <Tabs
    screenOptions={{
      headerShown: false,
      tabBarShowLabel: false,
      tabBarActiveTintColor: ACTIVE,
      tabBarInactiveTintColor: INACTIVE,
      tabBarStyle: {
        position: "absolute",
        bottom: 50,
        height: 70,
        width: "80%",
        alignSelf: "center",
        borderRadius: 6,
        paddingHorizontal: 0, // Remove padding to let items fill the space
        backgroundColor: "#1E1E1E",
        borderTopWidth: 0,
        marginHorizontal: "10%", // Remove negative margin
        elevation: 12,
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 2 },
        ...Platform.select({ android: { paddingBottom: 0 } }),
      },
      tabBarItemStyle: { 
        height: 60, 
        marginTop: 14,
        paddingHorizontal: 0,
        marginHorizontal: 0, // Remove negative margin
        flex: 1, // Distribute space evenly
        justifyContent: "center", // Center content vertically
        alignItems: "center", // Center content horizontally
      },
      tabBarIconStyle: {
        marginHorizontal: 0,
      },
    }}
  >
    <Tabs.Screen name="home" options={{ tabBarIcon: icon("home") }} />
    <Tabs.Screen name="wallet" options={{ tabBarIcon: icon("wallet") }} />
    <Tabs.Screen name="message" options={{ tabBarIcon: icon("chatbubble-ellipses") }} />
    <Tabs.Screen name="settings" options={{ tabBarIcon: icon("settings-sharp") }} />
    <Tabs.Screen name="profile" options={{ tabBarIcon: icon("person") }} />
  </Tabs>
);

export default TabLayout;