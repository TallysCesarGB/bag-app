import { createContext, ReactNode, useState } from "react";

export type Product = {
  id: string;
  name: string;
  price: number;
};

export type BagItem = Product & {
  quantity: number;
  totalPrice: number;
};

type BagContextType = {
  bagItems: BagItem[];
  addToBag: (product: Product) => void;
  removeFromBag: (product: Product) => void;
  // futuramente: addToBag, removeFromBag, etc.
};

export const BagContext = createContext<BagContextType | undefined>(undefined);

function BagProvider({ children }: { children: ReactNode }) {
  const [bagItems, setBagItems] = useState<BagItem[]>([]);

  function addToBag(product: Product) {
    const indexItem = bagItems.findIndex((item) => item.id === product.id);
    if (indexItem !== -1) {
      let bagList = [...bagItems];
      bagList[indexItem] = {
        ...bagList[indexItem],
        quantity: (bagList[indexItem].quantity || 1) + 1,
        totalPrice:
          (bagList[indexItem].totalPrice || bagList[indexItem].price) +
          product.price,
      };
      setBagItems(bagList);
      return;
    }

    let newProduct = {
      ...product,
      quantity: 1,
      totalPrice: product.price,
    };

    setBagItems((prev) => [...prev, newProduct]);
  }

  function removeFromBag(product: Product) {
    const indexItem = bagItems.findIndex((item) => item.id === product.id);
    if (indexItem === -1) return;

    let bagList = [...bagItems];
    const item = bagList[indexItem];

    if (item.quantity > 1) {
      bagList[indexItem] = {
        ...bagList[indexItem],
        quantity: (bagList[indexItem].quantity || 1) - 1,
        totalPrice:
          (bagList[indexItem].totalPrice || bagList[indexItem].price) -
          item.price,
      };
      setBagItems(bagList);
      return;
    }

    setBagItems((prev) => prev.filter((item) => item.id !== product.id));
  }

  return (
    <BagContext.Provider value={{ bagItems, addToBag, removeFromBag }}>
      {children}
    </BagContext.Provider>
  );
}

export default BagProvider;
