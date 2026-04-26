import { createContext, ReactNode, useState } from "react";

export type Product = {
  id: string;
  name: string;
  price: number;
};

type BagContextType = {
  bagItems: Product[];
  addToBag: (product: Product) => void;
  // futuramente: addToBag, removeFromBag, etc.
};

export const BagContext = createContext<BagContextType | undefined>(undefined);

function BagProvider({ children }: { children: ReactNode }) {
  const [bagItems, setBagItems] = useState<Product[]>([]);

  function addToBag(product: Product) {
    setBagItems((prev) => [...prev, product]);
  }

  return (
    <BagContext.Provider value={{ bagItems, addToBag }}>
      {children}
    </BagContext.Provider>
  );
}

export default BagProvider;
