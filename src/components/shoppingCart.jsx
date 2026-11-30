import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { Products } from "../data/products"; // Assuming your products data is here
import { StoreContext } from "../context/storeContext"; // Context for managing cart
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashAlt, faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import ProductModal from "./productModal"; // Modal to show product details
import AddedToCartModal from "./addedToCartModal"; // Modal for confirmation when added to cart
import "../css/shoppingCart.css"; // Custom styles for shopping cart

const ShoppingCart = () => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext); // Using context to manage cart state
  const [showModal, setShowModal] = useState(false); // For showing product modal
  const [showAddedToCartModal, setShowAddedToCartModal] = useState(false); // For added to cart confirmation modal
  const [selectedProduct, setSelectedProduct] = useState(null); // Product selected for viewing
  const [selectedColor, setSelectedColor] = useState(null); // Selected color of the product
  const [selectedImageIndex, setSelectedImageIndex] = useState(0); // Image index for carousel in modal

  // Calculate the total price of the cart
  const totalPrice = cartItems.reduce((total, item) => {
    const product = Products.find((p) => p.id === item.id); // Find the product in the data
    return total + product.price * item.count; // Add to total
  }, 0);

  // Calculate delivery fee based on total price
  const deliveryFee = totalPrice > 2000 ? 0 : 50;
  const finalTotal = totalPrice + deliveryFee; // Final total including delivery

  const isCartEmpty = cartItems.filter((item) => item.count > 0).length === 0; // Check if cart is empty

  // Open the modal with product details
  const openModal = (product, color = null) => {
    setSelectedProduct(product);
    setSelectedColor(color); // Set color if provided
    setSelectedImageIndex(0); // Reset image index for carousel
    setShowModal(true); // Show modal
  };

  return (
    <div className="container my-5">
      <div className="row">
        {/* Display message if cart is empty */}
        {!isCartEmpty && <h3 className="mb-3">Bag</h3>}
        {isCartEmpty && (
          <div className="col-12 text-center mt-3">
            <h1 className="mt-5 mb-3 display-4 text-dark">There is No item in your bag!</h1>
            <p>
              Sign in to see if you have any saved items. Or continue shopping.
            </p>
            <Link to="/store">
              <button className="btn btn-dark rounded-pill text-center py-3 p-3">
                Continue Shopping
              </button>
            </Link>
          </div>
        )}

        {/* Display cart items */}
        <div className="col-md-7">
          {cartItems
            .filter((item) => item.count > 0) // Filter out items with 0 quantity
            .map((cartItem) => {
              const product = Products.find((p) => p.id === cartItem.id);
              if (!product) return null; // If product is not found, return null

              const colorOption = product.options?.find(
                (opt) => opt.color === cartItem.color
              );
              const availableQuantity = colorOption?.quantity || 0;
              const isOutOfStock = availableQuantity === 0;

              return (
                <div
                  key={`${product.id}-${cartItem.color || "default"}`}
                  className="d-flex bg-white p-3 mb-3 rounded shadow-sm"
                >
                  <div className="me-3 d-flex flex-column align-items-center">
                    <img
                      src={product.productImages[0]} // First image of the product
                      alt={product.productName}
                      className="rounded"
                      style={{
                        width: "100px",
                        height: "100px",
                        objectFit: "contain",
                        cursor: "pointer",
                      }}
                      onClick={() => openModal(product, cartItem.color)} // Open product modal on image click
                    />

                    <div className="d-flex align-items-center rounded-border mt-3 text-dark">
                      <button
                        className="btn btn-circle"
                        onClick={() =>
                          removeFromCart(product.id, cartItem.color) // Remove item from cart
                        }
                      >
                        <FontAwesomeIcon
                          icon={cartItem.count > 1 ? faMinus : faTrashAlt}
                          style={{ color: "#4a4a4a" }}
                        />
                      </button>

                      <span className="mx-2 fw-bold">{cartItem.count}</span>

                      <button
                        className="btn btn-circle"
                        onClick={() => addToCart(product.id, cartItem.color)} // Add item to cart
                        disabled={isOutOfStock || cartItem.count >= availableQuantity} // Disable if out of stock
                      >
                        <FontAwesomeIcon
                          icon={faPlus}
                          style={{ color: "#4a4a4a" }}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="flex-grow-1 d-flex flex-column mt-4">
                    <h6 className="fw-bold mb-1">{product.productName}</h6>
                    {cartItem.color && (
                      <p className="text-muted small mb-0">
                        Color: {cartItem.color}
                      </p>
                    )}
                    {isOutOfStock && (
                      <p className="text-danger small">Out of Stock</p>
                    )}
                  </div>

                  <div className="me-4 d-none d-md-block mt-4">
                    <p className="fw-bold">${product.price}</p>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Display checkout summary */}
        {!isCartEmpty && (
          <div className="col-md-5">
            <div className="card rounded-card p-4 shadow-sm">
              <h4 className="mb-4">Summary</h4>
              <div className="d-flex justify-content-between mb-2">
                <h6 className="fw-bold">Subtotal</h6>
                <h6>${totalPrice}</h6>
              </div>
              <div className="d-flex justify-content-between">
                <h6 className="fw-bold mb-0">Estimated Delivery & Handling</h6>
                <h6>${deliveryFee}</h6>
              </div>
              <p className="mb-3 text-secondary small">
                Delivery is free for orders over $2000
              </p>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <h5 className="fw-bold">Total</h5>
                <h5>${finalTotal}</h5>
              </div>
              <button
                className="btn btn-dark checkout-btn w-100 mt-1"
                onClick={() =>
                  (window.location.href =
                    "https://developers.ziraatbank.com.tr/pages/home.html")
                }
              >
                Go to Checkout
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          id={selectedProduct.id}
          show={showModal}
          onClose={() => setShowModal(false)} // Close modal
          productImages={selectedProduct.productImages}
          productName={selectedProduct.productName}
          price={selectedProduct.price}
          options={selectedProduct.options}
          addToCart={addToCart}
          description1={selectedProduct.description1}
          description2={selectedProduct.description2}
          cartItems={cartItems}
          setShowAddedToCartModal={setShowAddedToCartModal}
          selectedImageIndex={selectedImageIndex}
          selectedColor={selectedColor}
        />
      )}

      {/* Added to Cart Modal */}
      {showAddedToCartModal && selectedProduct && (
        <AddedToCartModal
          show={showAddedToCartModal}
          onClose={() => setShowAddedToCartModal(false)} // Close the modal
          productImage={selectedProduct.productImages[0]}
          productName={selectedProduct.productName}
        />
      )}
    </div>
  );
};

export default ShoppingCart;
