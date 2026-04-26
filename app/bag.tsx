import { StyleSheet, Text, View } from "react-native";

export default function CartPage() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Cart Page</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
  },
});
