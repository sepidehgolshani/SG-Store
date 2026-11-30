import React, { useContext, useEffect, useState } from "react";
import { StoreContext } from "../context/storeContext";
import Product from "./product"; // Assuming the Product component is responsible for rendering each product
import {Products} from "../data/products"; // Import the Products data

const Favorites = () => {
  const { favorites } = useContext(StoreContext);

  // State to store the favorite products and loading state
  const [favoriteProducts, setFavoriteProducts] = useState([]);
  const [loading, setLoading] = useState(true); // Track loading state

  useEffect(() => {
    // Simulate fetching data from localStorage
    const savedFavorites = JSON.parse(localStorage.getItem("Favorite_items"));

    if (savedFavorites) {
      // If found, update the state with the correct favorite products
      setFavoriteProducts(
        Products.filter((product) => savedFavorites.includes(product.id))
      );
    }

    // Set loading to false once the data is fetched
    setLoading(false);
  }, [favorites]); // Add `favorites` dependency to ensure it updates when favorites change

  if (loading) {
    // Optionally, you could show a loading spinner here if preferred
    return <div className="text-center">Loading...</div>;
  }

  return (
    <div className="container my-5">
      {favoriteProducts.length > 0 && (
        <h1 className="text-center">Your Favorite Products</h1>
      )}
      <div className="row d-flex justify-content-start mt-5">
        {favoriteProducts.length > 0 ? (
          favoriteProducts.map((product) => (
            <div
              key={product.id}
              className="col-12 col-md-6 col-lg-4 mb-4 d-flex justify-content-center"
            >
              <Product data={product} />
            </div>
          ))
        ) : (
          <p className="text-center mt-5 fw-bold fs-3">
            No favorite products added yet.
          </p>
        )}
      </div>
    </div>
  );
};

export default Favorites;
