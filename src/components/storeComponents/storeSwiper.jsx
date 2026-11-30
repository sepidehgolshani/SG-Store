import React from "react"; // Import React for building the component
import "../../css/store.css"; // Import the custom CSS styles for this component

// Import images/icons for the different categories
import icon0 from "../../assets/icons/all-icon.png";
import icon1 from "../../assets/icons/laptop-icon.png";
import icon2 from "../../assets/icons/phone-icon.png";
import icon3 from "../../assets/icons/ipad-icon.png";
import icon4 from "../../assets/icons/keyBoards-icon.png";
import icon5 from "../../assets/icons/watch-icon.png";
import icon6 from "../../assets/icons/watchBands-icon.png";
import icon7 from "../../assets/icons/headphone-icon.png";
import icon8 from "../../assets/icons/gaming-icon.png";
import icon9 from "../../assets/icons/camera-icon.png";
import icon10 from "../../assets/icons/protectiveCase-icon.png";
import icon11 from "../../assets/icons/specialOffers-icon.png";

// Import the Swiper component and required modules for the carousel
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css"; // Import Swiper's core CSS
import "swiper/css/navigation"; // Import Swiper's navigation module CSS
import { Navigation } from "swiper/modules"; // Import the navigation module for the Swiper

// Import FontAwesome icons for the carousel navigation buttons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";

// Define the iconLinks array containing all category icons and their respective categories
const iconLinks = [
  { id: 0, icon: icon0, category: "All", text: "All" }, // Category for all products
  { id: 1, icon: icon1, category: "Laptops", text: "Laptops" },
  { id: 2, icon: icon2, category: "Phones", text: "Phones" },
  { id: 3, icon: icon3, category: "Tablets", text: "Tablets" },
  { id: 4, icon: icon5, category: "Watch", text: "Watch" },
  { id: 5, icon: icon6, category: "Watch Bands", text: "Watch Bands" },
  { id: 6, icon: icon7, category: "Headphones", text: "Headphones" },
  { id: 7, icon: icon8, category: "Gaming", text: "Gaming" },
  { id: 8, icon: icon4, category: "Keyboards", text: "Keyboards" },
  { id: 9, icon: icon9, category: "Cameras", text: "Cameras" },
  { id: 10, icon: icon10, category: "Case", text: "Case" },
  { id: 11, icon: icon11, category: "Special Offers", text: "Special Offers" },
];

// The StoreSwiper component accepts a function (`onCategorySelect`) as a prop to handle category selection
const StoreSwiper = ({ onCategorySelect }) => {
  // State variables to track if the swiper is at the beginning or end
  const [isAtStart, setIsAtStart] = React.useState(true);
  const [isAtEnd, setIsAtEnd] = React.useState(false);

  // Handles swiper state changes (whether it's at the start or end)
  const handleSlideChange = (swiper) => {
    setIsAtStart(swiper.isBeginning); // Update isAtStart when swiper reaches the beginning
    setIsAtEnd(swiper.isEnd); // Update isAtEnd when swiper reaches the end
  };

  return (
    <div className="container-fluid mt-5 position-relative store-swiper-container">
      {/* Wrapper for the buttons and swiper */}
      <div className="d-flex align-items-center">
        {/* Previous button: only visible if not at the start of the swiper */}
        <button
          type="button"
          className="custom-prev-btn-store"
          style={{ display: isAtStart ? "none" : "inline-block" }}
        >
          <FontAwesomeIcon icon={faAngleLeft} />
        </button>
        {/* Vertical line next to the previous button */}
        <div
          className="vertical-line vertical-line-prev"
          style={{ display: isAtStart ? "none" : "inline-block" }}
        ></div>

        {/* Swiper component for displaying the icons in a horizontal carousel */}
        <Swiper
          modules={[Navigation]} // Enable the navigation module
          spaceBetween={0} // No space between slides
          navigation={{
            nextEl: ".custom-next-btn-store", // Next button selector
            prevEl: ".custom-prev-btn-store", // Previous button selector
          }}
          onSwiper={handleSlideChange} // Call handleSlideChange when the swiper is initialized
          onSlideChange={handleSlideChange} // Call handleSlideChange when the swiper slide changes
          className="swiper-container"
          breakpoints={{
            // Define how many slides to show based on screen width
            320: { slidesPerView: 2 },
            430: { slidesPerView: 3 },
            580: { slidesPerView: 4 },
            680: { slidesPerView: 5 },
            1000: { slidesPerView: 6 },
            1200: { slidesPerView: 7 },
          }}
        >
          {/* Iterate over iconLinks and create a SwiperSlide for each */}
          {iconLinks.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="text-center">
                <a
                  href="#"
                  onClick={() => onCategorySelect(item.category)} // Call onCategorySelect with the category of the selected item
                  className="d-block text-decoration-none text-dark icons-link"
                >
                  <div className="border p-2 p-md-4 rounded-circle d-inline-block">
                    {/* Icon image */}
                    <img
                      src={item.icon}
                      alt={item.text}
                      className="img-fluid"
                      style={{
                        width: "75px",
                        height: "75px",
                        objectFit: "cover", // Ensures the image covers the area without distortion
                      }}
                    />
                  </div>
                  {/* Display the text for each category */}
                  <p className="mt-2">{item.text}</p>
                </a>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Vertical line next to the next button */}
        <div
          className="vertical-line vertical-line-next"
          style={{ display: isAtEnd ? "none" : "inline-block" }}
        ></div>

        {/* Next button: only visible if not at the end of the swiper */}
        <button
          type="button"
          className="custom-next-btn-store ms-1"
          style={{ display: isAtEnd ? "none" : "inline-block" }}
        >
          <FontAwesomeIcon icon={faAngleRight} />
        </button>
      </div>
    </div>
  );
};

export default StoreSwiper;
