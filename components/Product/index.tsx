import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Product({
  data,
  addToBag,
}: {
  data: any;
  addToBag: () => void;
}) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.textProductName}>{data.name}</Text>
        <Text style={styles.textProductPrice}>
          {data.price.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </Text>
      </View>
      <TouchableOpacity>
        <Text style={styles.buttonAdd} onPress={addToBag}>
          +
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    paddingTop: 16,
    paddingBottom: 16,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  textProductName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  textProductPrice: {
    fontSize: 16,
    color: "#888",
    marginTop: 4,
  },
  buttonAdd: {
    fontSize: 24,
    color: "#479affe4",
    fontWeight: "bold",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#479affe4",
    borderRadius: 4,
  },
});
