import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface BagItemProps {
  data: any;
  addToBag: (item: any) => void;
  removeFromBag: (item: any) => void;
}

export default function Items({ data, addToBag, removeFromBag }: BagItemProps) {
  const [amount, setAmount] = useState(data?.quantity || 0);

  function handleAdd() {
    addToBag(data);
    setAmount((prev: number) => prev + 1);
  }

  function handleRemove() {
    if (amount === 0) return;
    setAmount((prev: number) => prev - 1);
    removeFromBag(data);
  }

  return (
    <View style={styles.container}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName} numberOfLines={1} ellipsizeMode="tail">
          {data.name}
        </Text>
        <View style={styles.itemPriceContainer}>
          <Text style={styles.itemPrice}>
            {data.price.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}{" "}
            un |
          </Text>
          <Text style={styles.itemPrice}>
            {(data.price * amount).toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </Text>
        </View>
      </View>

      <View style={styles.quantityContainer}>
        <TouchableOpacity onPress={handleRemove}>
          <Text style={styles.buttonRemove}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantity}>{amount}</Text>
        <TouchableOpacity onPress={handleAdd}>
          <Text style={styles.buttonAdd}>+</Text>
        </TouchableOpacity>
      </View>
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
  itemInfo: {
    flex: 1,
    marginRight: 12,
    flexShrink: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: "bold",
    flexWrap: "wrap",
  },
  itemPriceContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 4,
  },
  itemPrice: {
    fontSize: 16,
    color: "#888",
    marginTop: 4,
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  buttonRemove: {
    fontSize: 24,
    color: "#479affe4",
    fontWeight: "bold",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#479affe4",
    borderRadius: 4,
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
  quantity: {
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 8,
  },
});
