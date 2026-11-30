import { Modal, Carousel } from "react-bootstrap";
import { useState, useEffect } from "react";
import "../css/product.css";
import AddedToCartModal from "./addedToCartModal";

const ProductModal = ({
  id,
  show,
  onClose,
  productImages,
  productName,
  description1,
  description2,
  price,
  options,
  addToCart,
  cartItems,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(null);
  const [showAddedToCartModal, setShowAddedToCartModal] = useState(false);
  const [cartMessage, setCartMessage] = useState(""); // State to hold the cart message
  const [outOfStockMessage, setOutOfStockMessage] = useState(""); // State to hold out of stock message

  const [colorError, setColorError] = useState("");

  useEffect(() => {
    if (show) {
      setActiveIndex(0);
      setSelectedColor(null);
      setCartMessage(""); // Reset the message when the modal opens
      setOutOfStockMessage(""); // Reset out of stock message
      setColorError("");
    }
  }, [show]);

  useEffect(() => {
    if (!colorError) return;

    const timer = setTimeout(() => {
      setColorError("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [colorError]);

  const handleSelect = (selectedIndex) => {
    setActiveIndex(selectedIndex);
  };

  const handleColorSelect = (color) => {
    setSelectedColor(color);
    setColorError("");

    const selectedOption = options.find((option) => option.color === color);

    if (selectedOption && selectedOption.quantity === 0) {
      setOutOfStockMessage("(Sorry! This item is out of stock.)");
    } else {
      setOutOfStockMessage("");
    }
  };

  const handleBuyClick = () => {
    if (!selectedColor) {
      setColorError("Please select a color.");
      return;
    }

    const selectedOption = options.find(
      (option) => option.color === selectedColor,
    );

    if (selectedOption && selectedOption.quantity > 0) {
      const existingItem = cartItems.find(
        (item) => item.id === id && item.color === selectedColor,
      );

      if (existingItem) {
        if (existingItem.count < selectedOption.quantity) {
          addToCart(id, selectedColor, existingItem.count + 1);
          setCartMessage(
            "The item has been successfully added to your cart. You can continue shopping or return to your bag.",
          );
        } else {
          setCartMessage(
            "Sorry, you have reached the quantity limit. Please remove an item and try again.",
          );
        }
      } else {
        addToCart(id, selectedColor, 1);
        setCartMessage(
          "The item has been successfully added to your cart. You can continue shopping or return to your bag.",
        );
      }

      setShowAddedToCartModal(true);
      onClose(); // Close ProductModal here
    } else {
      setCartMessage("Sorry, this item is out of stock.");
      setShowAddedToCartModal(true); // Ensure the AddedToCartModal is shown
      onClose(); // Close ProductModal for out of stock
    }
  };

  return (
    <>
      <Modal
        show={show}
        onHide={onClose}
        size="lg"
        centered
        className="rounded-modal"
      >
        <Modal.Header closeButton className="custom-close-button" />
        <Modal.Body className="pt-0">
          <div className="row">
            <div className="col-lg-6 position-relative">
              <Carousel
                className="modal-carousel"
                activeIndex={activeIndex}
                onSelect={handleSelect}
                controls={false}
                indicators={false}
                interval={null}
              >
                {productImages.map((img, index) => (
                  <Carousel.Item key={index}>
                    <img
                      src={img}
                      alt={`${productName} - ${index + 1}`}
                      className="d-block w-100"
                      style={{
                        maxHeight: "400px",
                        objectFit: "contain",
                      }}
                    />
                  </Carousel.Item>
                ))}
              </Carousel>

              {activeIndex > 0 && (
                <span
                  className="modal-crousel-icon"
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "10px",
                    transform: "translateY(-50%)",
                    fontSize: "2rem",
                    cursor: "pointer",
                  }}
                  onClick={() => setActiveIndex(activeIndex - 1)}
                >
                  &#10094;
                </span>
              )}

              {activeIndex < productImages.length - 1 && (
                <span
                  className="modal-crousel-icon"
                  style={{
                    position: "absolute",
                    top: "50%",
                    right: "10px",
                    transform: "translateY(-50%)",
                    fontSize: "2rem",
                    cursor: "pointer",
                  }}
                  onClick={() => setActiveIndex(activeIndex + 1)}
                >
                  &#10095;
                </span>
              )}

              <div className="custom-indicators d-flex justify-content-center mt-2">
                {productImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`indicator-dot ${
                      activeIndex === index ? "active" : ""
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="col-lg-6 p-4">
              <Modal.Title className="fs-3 fw-bold">{productName}</Modal.Title>
              <p className="fs-6 mt-3 fw-semibold">Price: {price}$</p>
              <p className="fs-5 fw-semibold text-secondary">
                Pick your favorite.
              </p>
              <p className="mb-0 fw-semibold d-flex align-items-center">
                Color{selectedColor ? ` - ${selectedColor}` : ""}
                {outOfStockMessage && (
                  <span
                    className="text-danger ms-3"
                    style={{ fontSize: "0.8rem" }}
                  >
                    {outOfStockMessage}
                  </span>
                )}
              </p>

              {options && options.length > 0 && (
                <div className="color-options mt-3">
                  <div className="d-flex">
                    {options.map((option, idx) => (
                      <div
                        key={idx}
                        className={`color-circle-modal mx-2 ${
                          selectedColor === option.color ? "selected" : ""
                        }`}
                        style={{ backgroundColor: option.color.toLowerCase() }}
                        onClick={() => handleColorSelect(option.color)}
                        title={`${option.color} (${option.quantity} available)`}
                      ></div>
                    ))}
                  </div>
                </div>
              )}

              <hr />
              <p>{description1}</p>
              <hr />
              <p className="mb-0"> {description2}</p>
            </div>
          </div>
        </Modal.Body>
        <div className="d-flex align-items-center justify-content-end gap-3 p-3">
          {colorError && (
            <small className="color-error-toast" role="alert">
              {colorError}
            </small>
          )}

          <button
            type="button"
            className="btn btn-dark buy-btn"
            style={{ position: "static" }}
            onClick={handleBuyClick}
          >
            Buy
          </button>
        </div>
      </Modal>

      <AddedToCartModal
        show={showAddedToCartModal}
        onClose={() => setShowAddedToCartModal(false)}
        productImage={productImages[0]}
        productName={productName}
        selectedColor={selectedColor}
        cartMessage={cartMessage} // Pass the message here
      />
    </>
  );
};

export default ProductModal;
