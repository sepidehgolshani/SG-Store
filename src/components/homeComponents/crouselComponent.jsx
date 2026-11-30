import React, { useState, useEffect } from "react";
import crousel1Large from "../../assets/images/home/crousel1.jpg";
import crousel1Small from "../../assets/images/home/crousel1-small.jpg";
import crousel2Large from "../../assets/images/home/crousel2.jpg";
import crousel2Small from "../../assets/images/home/crousel2-small.jpg";
import crousel3Large from "../../assets/images/home/crousel3.jpg";
import crousel3Small from "../../assets/images/home/crousel3-small.jpg";

const CarouselComponent = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768); // Check if the screen width is smaller than 768px (mobile screen)

  useEffect(() => {
    // Listen to screen resizing
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // Update state based on the screen size
    };
    window.addEventListener("resize", handleResize); // Event listener for window resize
    return () => window.removeEventListener("resize", handleResize); // Clean up the event listener when the component unmounts
  }, []);

  return (
    <div
      id="carouselExample"
      className="carousel slide carousel-fade"
      data-bs-ride="carousel"
      data-bs-interval="2000"
    >
      {/* Carousel Indicators */}
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide-to="0"
          className="active"
          aria-label="Slide 1"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide-to="1"
          aria-label="Slide 2"
        ></button>
        <button
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide-to="2"
          aria-label="Slide 3"
        ></button>
      </div>

      {/* Carousel Items */}
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img
            src={isMobile ? crousel1Small : crousel1Large} // Display different image based on screen size
            className="d-block w-100 carousel-img"
            alt="Slide 1"
          />
          <div className="carousel-caption d-block">
            <h5>Welcome to Our Website</h5>
            <p>Explore our amazing features and services.</p>
            <a href="/store" className="btn btn-lg custom-btn">
              Buy
            </a>{" "}
            {/* Buy button linking to store */}
          </div>
        </div>
        <div className="carousel-item">
          <img
            src={isMobile ? crousel2Small : crousel2Large} // Display different image based on screen size
            className="d-block w-100 carousel-img"
            alt="Slide 2"
          />
          <div className="carousel-caption d-block ">
            <h5>Our Services</h5>
            <p>We offer a wide range of professional services.</p>
            <a href="/store" className="btn btn-lg custom-btn">
              Buy
            </a>{" "}
            {/* Buy button linking to store */}
          </div>
        </div>
        <div className="carousel-item">
          <img
            src={isMobile ? crousel3Small : crousel3Large} // Display different image based on screen size
            className="d-block w-100 carousel-img"
            alt="Slide 3"
          />
          <div className="carousel-caption d-block">
            <h5>Join Us Today</h5>
            <p>Become a part of our community and grow with us.</p>
            <a href="/store" className="btn btn-lg custom-btn">
              Buy
            </a>{" "}
            {/* Buy button linking to store */}
          </div>
        </div>
      </div>

      {/* Carousel Controls */}
      {/* <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button> */}
    </div>
  );
};

export default CarouselComponent;
