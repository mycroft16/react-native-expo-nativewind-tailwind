 
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { Drawer } from "expo-router/drawer";
import { ReactNode } from "react";

const DrawerLayout = () => {
  return (
    <Drawer>
      <Drawer.Screen
        name="(tabs)"
        options={{
          headerShown: false,
          title: "Home",
          drawerIcon: ({ color }: { color: string }): ReactNode => (
            <FontAwesome5 name="home" size={16} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="support"
        options={{
          headerShown: true,
          title: "Support",
          drawerIcon: ({ color }: { color: string }): ReactNode => (
            <FontAwesome5 name="question-circle" size={16} color={color} />
          ),
        }}
      />
    </Drawer>
  );
};

export default DrawerLayout;
