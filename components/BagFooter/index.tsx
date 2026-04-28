import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function BagFooter({ items }: { items: any[] }) {
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <View style={footerStyles.container}>
      <View style={footerStyles.row}>
        <Text style={footerStyles.label}>Items ({totalItems})</Text>
        <Text style={footerStyles.value}>
          {total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </Text>
      </View>

      <View style={footerStyles.divider} />

      <View style={footerStyles.row}>
        <Text style={footerStyles.totalLabel}>Total</Text>
        <Text style={footerStyles.totalValue}>
          {total.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </Text>
      </View>

      <TouchableOpacity style={footerStyles.button}>
        <Text style={footerStyles.buttonText}>Finalize order</Text>
      </TouchableOpacity>
    </View>
  );
}

const footerStyles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    borderColor: "#ccc",
    paddingTop: 16,
    marginTop: 8,
    gap: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 15,
    color: "#888",
  },
  value: {
    fontSize: 15,
    color: "#888",
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  button: {
    backgroundColor: "#479aff",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 4,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
