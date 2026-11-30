import "../css/product.css";
import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { StoreContext } from "../context/storeContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookmark as solidBookmark } from "@fortawesome/free-solid-svg-icons";
import { faBookmark as regularBookmark } from "@fortawesome/free-regular-svg-icons";
import ProductModal from "./productModal";

const Product = ({ data }) => {
  const { id, productName, productImages, price, options, description1, description2 } = data;

  const {
    cartItems,
    favorites = [],
    addToCart,
    toggleFavorite,
  } = useContext(StoreContext);

  const [activeImage, setActiveImage] = useState(0);
  const [showImageModal, setShowImageModal] = useState(false);
  const [showAddedToCartModal, setShowAddedToCartModal] = useState(false);
  const [isImageHovered, setIsImageHovered] = useState(false);

  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  const cartItem = cartItems?.find((item) => item.id === id);
  const isFavorite = favorites?.includes(id);

  const navigate = useNavigate();

  const handleImageClick = () => {
    setShowImageModal(true);
  };

  const handleCloseImageModal = () => {
    setShowImageModal(false);
  };

  const handleColorSelect = (color) => {
    setSelectedColor(color);
    setSelectedQuantity(1); // Reset quantity when color changes
  };

  const handleQuantityChange = (e) => {
    const quantity = parseInt(e.target.value, 10);
    if (quantity <= 0) return; // Prevent negative or zero quantities
    setSelectedQuantity(quantity);
  };

  return (
    <div className="card product-card">
      <h3 className="product-name">{productName}</h3>

      <div
        className="card-img-wrapper"
        onClick={handleImageClick}
        onMouseEnter={() => setIsImageHovered(true)}
        onMouseLeave={() => setIsImageHovered(false)}
      >
        <img
          src={productImages[activeImage]}
          alt={productName}
          className="card-img-top product-img"
          style={{ width: "100%", height: "200px", objectFit: "contain" }}
        />

        {isImageHovered && (
          <button className="take-a-close-look-btn" onClick={handleImageClick}>
            Take a closer look
          </button>
        )}
      </div>

      {options && options.length > 0 && (
        <div className="color-options">
          <div className="d-flex">
            {options.map((option, idx) => (
              <div
                key={idx}
                className={`color-circle mx-2 ${
                  selectedColor === option.color ? "selected" : ""
                }`}
                style={{ backgroundColor: option.color.toLowerCase() }}
                onClick={() => handleColorSelect(option.color)}
                title={option.color}
              ></div>
            ))}
          </div>
        </div>
      )}

      <div className="d-flex align-items-center justify-content-around mb-5">
        <p className="product-price ms-1 me-5">Starting Price: {price}$</p>
        <button className="btn btn-dark buy-btn" onClick={handleImageClick}>
          Buy
        </button>
      </div>

      <button
        className="btn btn-link favorite-btn"
        onClick={() => toggleFavorite(id)}
      >
        <FontAwesomeIcon
          icon={isFavorite ? solidBookmark : regularBookmark}
          style={{ color: "#111", fontSize: "1rem" }}
        />
      </button>

      <ProductModal
        id={id}
        show={showImageModal}
        onClose={() => setShowImageModal(false)}
        productImages={productImages}
        productName={productName}
        price={price}
        options={options}
        description1={description1}
        description2={description2}
        addToCart={addToCart}
        cartItems={cartItems}
        setShowAddedToCartModal={setShowAddedToCartModal}
      />
    </div>
  );
};

export default Product;
