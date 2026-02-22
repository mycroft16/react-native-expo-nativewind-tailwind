import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { DrawerToggleButton } from "@react-navigation/drawer";
import { Tabs } from "expo-router";
import { ReactNode } from "react";

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerLeft: () => <DrawerToggleButton />,
        tabBarActiveBackgroundColor: "#f5a500",
        tabBarInactiveBackgroundColor: "#ffffff",
        tabBarActiveTintColor: "#000000",
        tabBarInactiveTintColor: "#e4e4e4",
        tabBarLabelStyle: {
          fontSize: 14,
          marginTop: 3,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarAccessibilityLabel: "Home",
          tabBarIcon: ({ color }: { color: string }): ReactNode => (
            <FontAwesome5 size={28} name="home" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="route"
        options={{
          title: "Route",
          tabBarAccessibilityLabel: "Route",
          tabBarIcon: ({ color }: { color: string }): ReactNode => (
            <FontAwesome5 size={28} name="route" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="vehicle"
        options={{
          title: "Vehicle",
          tabBarAccessibilityLabel: "Vehicle",
          tabBarIcon: ({ color }: { color: string }): ReactNode => (
            <FontAwesome5 size={28} name="bus" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarAccessibilityLabel: "Profile",
          tabBarIcon: ({ color }: { color: string }): ReactNode => (
            <FontAwesome5 size={28} name="user-alt" color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabLayout;
