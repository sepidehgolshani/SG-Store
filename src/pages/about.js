import React from "react";

export default function About() {
  return (
    <main>
      {/* Title Section */}
      <div className="title-section pt-5">
        <div className="text-center">
          <h1>Discover the Future of Technology</h1>
          <p>Innovative. Powerful. Connected.</p>
          <a href="/store">
            <button
              style={{
                backgroundColor: "black",
                color: "white",
                border: "none",
                padding: "0.5rem 1rem",
                borderRadius: "5px",
              }}
              className="btn"
            >
              Shop Now
            </button>
          </a>
        </div>
      </div>

      {/* About Our Store Content */}
      <div className="container py-5">
        <h1 className="text-center" style={{ color: "#1d1d1f" }}>
          About Our Tech Store
        </h1>
        <p className="lead text-center" style={{ color: "#1d1d1f" }}>
          Welcome to our tech store – your one-stop destination for the latest
          computers, laptops, and cell phones. We offer cutting-edge technology
          and exceptional customer service to meet all your tech needs.
        </p>

        {/* Featured Products Section */}
        <h2 className="mt-4" style={{ color: "#1d1d1f" }}>
          Our Featured Products
        </h2>
        <ul className="list-group">
          <li className="list-group-item">
            <strong>High Performance Laptops:</strong> Experience power and
            efficiency with our range of laptops designed for professionals and
            gamers alike.
          </li>
          <li className="list-group-item">
            <strong>Ultra-Slim Computers:</strong> Enjoy sleek designs and
            robust performance with our modern desktop computers.
          </li>
          <li className="list-group-item">
            <strong>Latest Smartphones:</strong> Stay connected with our
            selection of the newest cell phones featuring cutting-edge
            technology.
          </li>
          <li className="list-group-item">
            <strong>Accessories & More:</strong> Discover a wide variety of
            accessories to enhance your tech experience.
          </li>
        </ul>

        {/* Commitment Section */}
        <h2 className="mt-4" style={{ color: "#1d1d1f" }}>
          Our Commitment
        </h2>
        <p style={{ color: "#1d1d1f" }}>
          We are dedicated to providing our customers with top-quality products
          and unbeatable service. Our commitment to innovation and excellence
          ensures that you always have access to the best technology available.
        </p>

        {/* Why Shop With Us Section */}
        <h2 className="mt-4" style={{ color: "#1d1d1f" }}>
          Why Shop With Us?
        </h2>
        <p style={{ color: "#1d1d1f" }}>
          Our store combines the latest in tech innovation with exceptional
          customer care. Whether you’re a tech enthusiast or a professional, we
          empower you with products that deliver both performance and style.
        </p>
      </div>
    </main>
  );
}
