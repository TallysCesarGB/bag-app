import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useContext, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Product from "../components/Product";
import { BagContext } from "../contexts/BagContext";

export default function HomePage() {
  const context = useContext(BagContext);
  if (!context) {
    throw new Error("BagContext must be used within a BagProvider");
  }
  const { bagItems, addToBag } = context;

  function goToBag() {
    router.push("/bag");
  }

  const [products, setProducts] = useState([
    {
      id: "1",
      name: "Arroz Branco Tio João 1kg",
      price: 7.5,
    },
    {
      id: "2",
      name: "Feijão Carioca Camil 1kg",
      price: 8.9,
    },
    {
      id: "3",
      name: "Macarrão Espaguete Barilla 500g",
      price: 6.75,
    },
    {
      id: "4",
      name: "Óleo de Soja Liza 900ml",
      price: 7.2,
    },
    {
      id: "5",
      name: "Leite Integral Italac 1L",
      price: 4.8,
    },
    {
      id: "6",
      name: "Café Torrado Pilão 500g",
      price: 14.3,
    },
    {
      id: "7",
      name: "Açúcar Refinado União 1kg",
      price: 5.4,
    },
    {
      id: "8",
      name: "Biscoito Recheado Oreo 90g",
      price: 3.5,
    },
    {
      id: "9",
      name: "Refrigerante Coca-Cola 2L",
      price: 9.99,
    },
    {
      id: "10",
      name: "Chocolate ao Leite Nestlé 90g",
      price: 5.99,
    },
  ]);

  function handleAddToBag(product: any) {
    addToBag(product);
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.bagContent}>
        <Text style={styles.textTitle}>Lista de Produtos</Text>

        <TouchableOpacity onPress={goToBag}>
          <View style={styles.bagIcon}>
            <Text style={styles.bagIconQuantity}>{bagItems?.length}</Text>
          </View>
          <Feather name="shopping-bag" size={32} color="#333" />
        </TouchableOpacity>
      </View>

      <FlatList
        style={styles.productList}
        data={products}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Product data={item} addToBag={() => handleAddToBag(item)} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fafafa",
  },
  textTitle: {
    fontSize: 32,
    fontWeight: "bold",
  },
  bagContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 24,
  },
  bagIcon: {
    position: "absolute",
    top: -8,
    right: -8,
    backgroundColor: "#479affe4",
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  bagIconQuantity: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  productList: {
    flex: 1,
  },
});
