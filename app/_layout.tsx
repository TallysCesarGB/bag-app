import BagProvider from "@/contexts/BagContext";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <BagProvider>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            headerTitle: "Home",
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="bag"
          options={{
            headerTitle: "My Bag",
          }}
        />
      </Stack>
    </BagProvider>
  );
}
