import { Platform, Pressable, Text, View } from "react-native";

const Index = () => {
  const rippleConfig = {
    color: "#00BFFF", // Ripple color
    borderless: false, // Confines the ripple within the view bounds
    radius: 80, // Radius of the ripple effect
    foreground: true, // Render the ripple in the foreground
  };

  return (
    <View className="flex justify-center items-center bg-schoolbus-yellow">
      <Text className="text-red-500">Home Page</Text>
      <Pressable
        android_ripple={Platform.OS === "android" ? rippleConfig : undefined}
        style={({ pressed }) => [
          Platform.OS === "ios" && pressed && { opacity: 0.7 },
        ]}
        className="bg-blue-300 border-black m-10 p-10"
      >
        <Text className="text-black font-bold text-lg">I&apos;m a Button</Text>
      </Pressable>
    </View>
  );
};
export default Index;
