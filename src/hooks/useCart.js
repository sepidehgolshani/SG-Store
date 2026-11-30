import { useEffect, useState } from "react";

export const useCart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem("Shopping_cart");
    setCartItems(data ? JSON.parse(data) : []);

    const favoriteData = localStorage.getItem("Favorite_items");
    setFavorites(favoriteData ? JSON.parse(favoriteData) : []);
  }, []);

  useEffect(() => {
    if (cartItems.length > 0) {
      localStorage.setItem("Shopping_cart", JSON.stringify(cartItems));
    }
  }, [cartItems]);

  useEffect(() => {
    // Save the favorites to localStorage whenever they change
    if (favorites.length > 0) {
      localStorage.setItem("Favorite_items", JSON.stringify(favorites));
    }
  }, [favorites]);

  const addToCart = (itemId, color = null) => {
    const existingIndex = cartItems.findIndex(
      (item) => item.id === itemId && item.color === color
    );

    if (existingIndex !== -1) {
      // Increase count for existing item with same color
      const updatedItems = [...cartItems];
      updatedItems[existingIndex].count += 1;
      setCartItems(updatedItems);
    } else {
      // Add new item with color
      setCartItems([...cartItems, { id: itemId, count: 1, color }]);
    }
  };

  const removeFromCart = (itemId, color = null) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) => {
          if (item.id === itemId && item.color === color) {
            return { ...item, count: item.count - 1 };
          }
          return item;
        })
        .filter((item) => item.count > 0)
    );
  };

  const toggleFavorite = (itemId) => {
    setFavorites((prevFavorites) => {
      const updatedFavorites = prevFavorites.includes(itemId)
        ? prevFavorites.filter((id) => id !== itemId)
        : [...prevFavorites, itemId];

      // Directly update localStorage after the state change
      localStorage.setItem("Favorite_items", JSON.stringify(updatedFavorites));

      return updatedFavorites;
    });
  };

  return { cartItems, favorites, addToCart, removeFromCart, toggleFavorite };
};
