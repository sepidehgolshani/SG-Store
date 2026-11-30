import "../css/home.css";
import { Link } from "react-router-dom";
import ProductSwiper from "../components/homeComponents/productSwiper";
import CarouselComponent from "../components/homeComponents/crouselComponent";
import VideoComponent from "../components/homeComponents/videoComponent";
import SpecialOffers from "../components/homeComponents/specialOffers";
import InfoCards from "../components/homeComponents/infoCards";

import logo from "../assets/images/logo.png";

const Home = () => {
  return (
    <div className="container-fluid px-0 text-black">
      <div className="row align-items-center p-3 my-5">
        <div className="col-md-5 text-center">
          <img
            src={logo}
            alt="SG Store Logo"
            className="img-fluid"
            style={{ maxWidth: "300px" }}
          />
        </div>

        <div className="col-md-7 text-center text-md-start">
          <h3 className="fs-3 mb-0 ">
            Discover a world of innovative technology, premium quality, and
            modern designs, carefully selected to enhance your everyday life.
          </h3>
        </div>
      </div>

      <div className="home-cover d-flex justify-content-center align-items-center mb-3">
        <div className="text-pos text-lg-start ps-lg-4">
          <h3 className="text-light fw-bold mt-3">Digital Laptops</h3>
          <h1 className="text-light fw-bold mt-3 ">Hello, Next-Gen Tech.</h1>
        </div>

        <div className="btn1-pos">
          <Link to="/store">
            <button className="btn btn-lg custom-btn">Buy</button>
          </Link>
          <h5 className="text-light mt-2 mb-3 ">Starting Price: 2000$</h5>
        </div>
      </div>

      <div className="products-section">
        <h2 className="text-center mb-3">Best Sellers Products</h2>
        <ProductSwiper />
      </div>

      <div className="mb-5">
        <CarouselComponent />
      </div>

      <div className="my-5">
        <VideoComponent />
      </div>

      <div className="mb-5">
        <SpecialOffers />
      </div>

      <div className="mb-5">
        <h1 className="text-dark fw-bold my-3 ms-5">
          Why SG Store is the Best <br /> Place to Buy Your Products.
        </h1>
        <InfoCards />
      </div>
      <div className="my-5">
        <>.</>
      </div>
    </div>
  );
};

export default Home;
