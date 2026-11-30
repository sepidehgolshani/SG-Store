import { createContext } from "react";
import { useCart } from "../hooks/useCart";

export const StoreContext = createContext({
  cartItems: null,
  addToCart: () => { },
  removeFromCart: () => { },
  resetCart: () => { },
  toggleFavorite: () => { }
});

export const StoreContextProvider = (props) => {
  return (
    <StoreContext.Provider value={useCart()}>
      {props.children}
    </StoreContext.Provider>
  );
};
