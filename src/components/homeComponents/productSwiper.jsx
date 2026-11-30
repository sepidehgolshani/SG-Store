import { Swiper, SwiperSlide } from "swiper/react"; // Import necessary components from Swiper for the carousel
import "swiper/css"; // Import Swiper CSS styles
import "swiper/css/navigation"; // Import Swiper's navigation styles for prev/next buttons
import { Navigation } from "swiper/modules"; // Import Navigation module to control swiper's prev/next buttons
import {Products} from "../../data/products"; // Import the product data (where all products are listed)
import Product from "../product"; // Import the Product component that displays each individual product
import { useState } from "react"; // Import useState to manage the swiper instance state

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"; // Import FontAwesome for icons (for next/prev buttons)
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons"; // Import left and right arrow icons for navigation

const ProductSwiper = () => {
  const [swiperInstance, setSwiperInstance] = useState(null); // State to hold the swiper instance to track navigation

  // Filter the products to show only the ones that are best sellers (isBestSeller === true)
  const bestSellerProducts = Products.filter((product) => product.isBestSeller);

  return (
    <Swiper
      modules={[Navigation]} // We are using only the Navigation module to handle prev/next navigation buttons
      navigation={{
        nextEl: ".product-swiper-button-next", // Selector for the next button
        prevEl: ".product-swiper-button-prev", // Selector for the prev button
        disabledClass: "swiper-button-disabled", // A class that will be added when the navigation buttons are disabled
      }}
      spaceBetween={20} // Space between the slides (20px)
      slidesPerView="auto" // Auto mode for the number of slides to show; it adjusts according to the card size
      centeredSlides={false} // Ensures that the slides aren't centered
      className="p-4" // Additional padding around the swiper component
      style={{ overflow: "hidden" }} // Hide any overflow (to ensure no unwanted scrollbars appear)
      onSwiper={setSwiperInstance} // Sets the swiper instance when it is initialized
      onSlideChange={(swiper) => {
        // Track when the slide changes (this is for customizing the appearance of navigation buttons)
        if (swiper.isBeginning) {
          document.querySelector(".product-swiper-button-prev").style.display =
            "none"; // Hide the previous button on the first slide
        } else {
          document.querySelector(".product-swiper-button-prev").style.display =
            "flex"; // Show the previous button otherwise
        }

        if (swiper.isEnd) {
          document.querySelector(".product-swiper-button-next").style.display =
            "none"; // Hide the next button on the last slide
        } else {
          document.querySelector(".product-swiper-button-next").style.display =
            "flex"; // Show the next button otherwise
        }
      }}
    >
      {bestSellerProducts.map((product) => (
        // Iterate over the filtered best seller products and create a slide for each
        <SwiperSlide key={product.id} style={{ maxWidth: "300px" }}>
          <Product data={product} /> {/* Display the individual product using the Product component */}
        </SwiperSlide>
      ))}

      {/* Custom navigation buttons */}
      <div className="product-swiper-button-prev">
        <FontAwesomeIcon icon={faAngleLeft} /> {/* Left arrow icon for the prev button */}
      </div>
      <div className="product-swiper-button-next">
        <FontAwesomeIcon icon={faAngleRight} /> {/* Right arrow icon for the next button */}
      </div>
    </Swiper>
  );
};

export default ProductSwiper;
