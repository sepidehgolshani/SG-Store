import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom"; // Use navigate to modify the URL
import StoreSwiper from "../components/storeComponents/storeSwiper";
import { Products } from "../data/products";
import Product from "../components/product";

const Store = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  // Read search query from URL
  const query = new URLSearchParams(location.search).get("q")?.toLowerCase();

  // Filter products
  const filteredProducts = Products.filter((product) => {
    const categoryMatch = selectedCategory
      ? product.category === selectedCategory
      : true;

    const searchMatch = query
      ? product.productName.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      : true;

    return categoryMatch && searchMatch;
  });

  // Handle category selection and clear search query
  const handleCategorySelect = (category) => {
    setSelectedCategory(category === "All" ? "" : category);
    navigate("/store"); // This removes ?q=... from the URL
  };

  return (
    <>
      <StoreSwiper onCategorySelect={handleCategorySelect} />
      <div className="container my-5">
        <div className="row d-flex justify-content-start">
          {filteredProducts.map((productData) => (
            <div
              key={productData.id}
              className="col-12 col-md-6 col-lg-4 mb-5 d-flex justify-content-center"
            >
              <Product data={productData} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Store;
