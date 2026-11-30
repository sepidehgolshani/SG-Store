import React, { useState, useEffect } from "react";
import imgSrc from "../../assets/images/home/specialOffers.jpg";

const SpecialOffers = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2025-03-30T00:00:00");

    const timer = setInterval(() => {
      const now = new Date();
      const distance = targetDate - now;

      if (distance <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="container-fluid px-0">
      <div className="position-relative">
        {/* تصویر پس‌زمینه */}
        <img
          src={imgSrc}
          className="w-100 img-fluid special-offer-img"
          alt="Special Offers"
          style={{ minHeight: "400px", objectFit: "cover" }}
        />

        <div
          className="d-flex flex-column align-items-center justify-content-center text-center text-white w-100 h-100 position-absolute top-0 start-0"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.3)" }} 
        >
          <h1 className="fw-bold fs-3 fs-md-1">Special Offers Ending Soon!</h1>

          <div className="d-flex flex-wrap justify-content-center gap-1 gap-sm-3">
            <div className="timer-box text-center">
              <span className="timer-value d-block fs-5 fs-md-3 fw-bold">
                {timeLeft.days}
              </span>
              <span className="timer-label d-block fs-6 fs-md-5">Days</span>
            </div>
            <div className="timer-box text-center">
              <span className="timer-value d-block fs-5 fs-md-3 fw-bold">
                {timeLeft.hours}
              </span>
              <span className="timer-label d-block fs-6 fs-md-5">Hours</span>
            </div>
            <div className="timer-box text-center">
              <span className="timer-value d-block fs-5 fs-md-3 fw-bold">
                {timeLeft.minutes}
              </span>
              <span className="timer-label d-block fs-6 fs-md-5">Minutes</span>
            </div>
            <div className="timer-box text-center">
              <span className="timer-value d-block fs-5 fs-md-3 fw-bold">
                {timeLeft.seconds}
              </span>
              <span className="timer-label d-block fs-6 fs-md-5">Seconds</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialOffers;
