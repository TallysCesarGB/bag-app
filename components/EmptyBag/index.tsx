import { StyleSheet, Text, View } from "react-native";

export default function EmptyBag() {
  return (
    <View style={emptyStyles.container}>
      <Text style={emptyStyles.icon}>🛒</Text>
      <Text style={emptyStyles.title}>Your bag is empty</Text>
      <Text style={emptyStyles.subtitle}>Add products to continue</Text>
    </View>
  );
}

const emptyStyles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
    gap: 8,
  },
  icon: {
    fontSize: 64,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    fontSize: 15,
    color: "#888",
  },
});
