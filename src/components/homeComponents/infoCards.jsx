import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleLeft,
  faAngleRight,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";

import payIcon from "../../assets/icons/pay-icon.png";
import returnIcon from "../../assets/icons/return-icon.png";
import deliveryIcon from "../../assets/icons/delivery-icon.png";
import supportIcon from "../../assets/icons/support-icon.png";
import giftIcon from "../../assets/icons/gift-icon.svg";
import offerIcon from "../../assets/icons/specialOffers-icon.png";

// Info card data (unchanged as per your request)
const infoData = [
  {
    id: 1,
    icon: payIcon,
    title: "Interest-free payments over time.",
    description:
      "Enjoy the flexibility of paying for your purchases in easy, interest-free installments.",
    modalTitle: "Flexible Payment Options for You", // Updated modal title
    modalDescription:
      "We understand that sometimes making a large purchase all at once can be challenging. That's why we offer interest-free payments over time, allowing you to spread the cost over several months. This option is available for MasterCard holders who opt for the monthly payment plan, providing you with the convenience to buy now and pay later.",
  },
  {
    id: 2,
    icon: returnIcon,
    title: "Effortless and Free Returns",
    description:
      "Shop with peace of mind, knowing you can return items easily and at no extra cost.",
    modalTitle: "Hassle-Free Returns Anytime", // Updated modal title
    modalDescription:
      "We want you to love every purchase. If for any reason you’re not satisfied, you can return any item with no hassle, within our return window. Whether it’s the wrong size, color, or simply not what you expected, our return process is quick and simple, so you can shop with confidence and no added cost.",
  },
  {
    id: 3,
    icon: deliveryIcon,
    title: "Various delivery and pickup choices.",
    description:
      "Enjoy flexibility with a variety of delivery and pickup options to suit your needs.",
    modalTitle: "Convenient Delivery and Pickup", // Updated modal title
    modalDescription:
      "We offer a range of delivery options, including free standard shipping and express delivery for those in a hurry. Additionally, we provide convenient pickup locations, so you can collect your purchase at a time and place that works best for you. Whether you’re at home or on the go, we’ve got you covered with the best delivery choices available.",
  },
  {
    id: 4,
    icon: supportIcon,
    title: "Enjoy live shopping sessions with an expert.",
    description:
      "Connect with a shopping expert in real-time and get answers to all your questions.",
    modalTitle: "Live Shopping Assistance at Your Service", // Updated modal title
    modalDescription:
      "Have questions about our products? Our live shopping sessions allow you to chat with an expert who can guide you through the shopping process, provide personalized recommendations, and help you make informed decisions. Whether you need help with sizing, product features, or simply want to know more, we’re here for you—live, in real-time.",
  },
  {
    id: 5,
    icon: offerIcon,
    title: "Exclusive Offers Tailored for You!",
    description:
      "Unlock special deals and discounts available only for you, making your shopping experience even more exciting.",
    modalTitle: "Special Offers Just for You!", // Updated modal title
    modalDescription:
      "We offer exclusive promotions, discounts, and limited-time offers just for you. Whether you're a loyal customer or simply signed up to our mailing list, we send you personalized offers based on your preferences. These offers are designed to provide you with the best savings on the products you love, so you can get more for less.",
  },
  {
    id: 6,
    icon: giftIcon,
    title: "The Ultimate Gift Card Experience",
    description: "Give the gift of choice with our easy-to-use gift cards.",
    modalTitle: "Gift Cards: The Perfect Present", // Updated modal title
    modalDescription:
      "Our gift cards are perfect for anyone who loves to shop but isn’t sure what to choose. They’re simple to use, easy to send, and available in various denominations. Whether it’s for a birthday, holiday, or just because, a gift card allows the recipient to select exactly what they want, making it the perfect gift for any occasion.",
  },
];

const InfoCards = () => {
  const [isPrevActive, setIsPrevActive] = useState(false);
  const [isNextActive, setIsNextActive] = useState(true);
  const [modalOpen, setModalOpen] = useState(false); // State to handle modal visibility
  const [selectedCard, setSelectedCard] = useState(null); // Store the clicked card info

  // Open modal when a card is clicked
  const openModal = (card) => {
    setSelectedCard(card);
    setModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setModalOpen(false);
    setSelectedCard(null);
  };

  return (
    <div className="container-fluid position-relative">
      {/* Navigation Buttons */}
      <div className="info-card-swiper-buttons me-3">
        <div
          className={`info-card-swiper-button-prev ${
            isPrevActive ? "active" : "inactive"
          }`}
        >
          <FontAwesomeIcon icon={faAngleLeft} />
        </div>
        <div
          className={`info-card-swiper-button-next ${
            isNextActive ? "active" : "inactive"
          }`}
        >
          <FontAwesomeIcon icon={faAngleRight} />
        </div>
      </div>

      {/* Swiper */}
      <Swiper
        modules={[Navigation]}
        navigation={{
          nextEl: ".info-card-swiper-button-next",
          prevEl: ".info-card-swiper-button-prev",
          disabledClass: "swiper-button-disabled",
        }}
        spaceBetween={20}
        slidesPerView="auto"
        centeredSlides={false}
        className="p-4"
        style={{ overflow: "hidden" }}
        onSlideChange={(swiper) => {
          setIsPrevActive(!swiper.isBeginning);
          setIsNextActive(!swiper.isEnd);
        }}
        onReachBeginning={() => setIsPrevActive(false)}
        onReachEnd={() => setIsNextActive(false)}
      >
        {infoData.map((item) => (
          <SwiperSlide key={item.id} style={{ maxWidth: "300px" }}>
            <div className="card info-card" onClick={() => openModal(item)}>
              <div className="card-body">
                <h5 className="card-title">
                  <img
                    src={item.icon}
                    alt={item.title}
                    style={{ width: "40px", height: "40px" }}
                  />
                </h5>
                <h4 className="card-text fw-bold">{item.title}</h4>
                <p className="card-text">{item.description}</p>
                <div className="info-card-button">
                  <FontAwesomeIcon icon={faPlus} />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Unique Modal with Specific Class */}
      {modalOpen && selectedCard && (
        <div className="modal-info-card" onClick={closeModal}>
          <div
            className="modal-info-card-content"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="modal-close-btn" onClick={closeModal}>
              ×
            </span>
            <div className="modal-body">
              <h2 className="text-dark fw-bold mt-5 mt-sm-3">
                {selectedCard.modalTitle}
              </h2>
              <p style={{ color: "#333" }}>{selectedCard.modalDescription}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InfoCards;
