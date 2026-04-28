import { useContext } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import BagFooter from "../components/BagFooter";
import BagItem from "../components/BagItem";
import EmptyBag from "../components/EmptyBag";
import { BagContext } from "../contexts/BagContext";

export default function CartPage() {
  const { bagItems, addToBag, removeFromBag } = useContext(BagContext)!;

  return (
    <View style={styles.container}>
      <FlatList
        data={bagItems}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<EmptyBag />}
        renderItem={({ item }) => (
          <BagItem
            data={item}
            addToBag={() => addToBag(item)}
            removeFromBag={() => removeFromBag(item)}
          />
        )}
        ListFooterComponent={
          bagItems.length > 0 ? <BagFooter items={bagItems} /> : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
