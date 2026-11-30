import React from "react";
import { Modal } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

const AddedToCartModal = ({
  show,
  onClose,
  productImage,
  productName,
  selectedColor,
  cartMessage = "", // Default to an empty string if undefined
}) => {
  const navigate = useNavigate();

  // Check if the message contains the text "Added to Bag" to display the success or error icon and title
  const isSuccess = cartMessage.includes(
    "The item has been successfully added to your cart. You can continue shopping or return to your bag."
  );

  return (
    <Modal show={show} onHide={onClose} centered className="rounded-modal">
      <Modal.Header closeButton className="custom-close-button">
        {isSuccess ? (
          <FontAwesomeIcon
            icon={faCheckCircle}
            className="text-success me-2"
            style={{ fontSize: "1.5rem" }}
          />
        ) : (
          <FontAwesomeIcon
            icon={faCheckCircle}
            className="text-danger me-2"
            style={{ fontSize: "1.5rem" }}
          />
        )}
        {isSuccess ? "Added to Bag" : "Oops!"}
      </Modal.Header>

      <Modal.Body
        className="d-flex align-items-center"
        style={{ maxHeight: "300px", overflowY: "auto" }}
      >
        <img
          src={productImage}
          alt={productName}
          className="contain"
          style={{ width: "120px", height: "120px", objectFit: "contain" }}
        />
        <div className="d-flex flex-column ms-3">
          <h4 className="fw-bold">{productName}</h4>
          <p className="fw-semibold text-secondary">
            Color : {selectedColor || "Not selected"}
          </p>
          <p>{cartMessage}</p> {/* Display the dynamic message here */}
        </div>
      </Modal.Body>

      <Modal.Footer className="d-flex flex-column gap-2">
        {isSuccess ? (
          <>
            <button
              className="viewBag-btn"
              onClick={() => {
                navigate("/shoppingCart");
                onClose();
              }}
            >
              View Bag
            </button>
            <button
              className="btn btn-dark checkout-btn"
              onClick={() => {
                navigate("/store");
                onClose();
              }}
            >
              Go Back to Shopping
            </button>
          </>
        ) : (
          <button
            className="btn btn-dark checkout-btn"
            onClick={() => onClose()} // Just close the modal if there's an error
          >
            Close
          </button>
        )}
      </Modal.Footer>
    </Modal>
  );
};

export default AddedToCartModal;
