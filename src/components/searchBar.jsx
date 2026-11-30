import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import "../css/customNav.css";

const SearchBar = ({ onClose, products }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // Navigate to Store page with query parameter
  const handleSearchSubmit = (term) => {
    if (term.trim() === "") return;
    setSearchTerm(term);
    navigate(`/store?q=${term}`);
    onClose(); // Close the search bar after pressing Enter
  };

  // Handles popular term clicks
  const handlePopularClick = (term) => {
    handleSearchSubmit(term);
  };

  // Filter matching products
  const filteredResults = searchTerm
    ? products.filter(
        (product) =>
          product.productName
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          product.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  // Handle search result click
  const handleResultClick = (e, term) => {
    if (e?.stopPropagation) {
      e.stopPropagation();
    }
    handleSearchSubmit(term);
  };

  return (
    <div className="search-bar" onMouseLeave={onClose}>
      <div className="search-container d-flex align-items-center">
        <div className="search-group d-flex align-items-center">
          <FontAwesomeIcon icon={faSearch} className="search-icon me-1" />
          <input
            type="text"
            className="search-input"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearchSubmit(searchTerm);
              }
            }}
          />
        </div>

        <button className="close-search" onClick={onClose}>
          <span>Cancel</span>
        </button>
      </div>

      <div className="popular-search">
        {searchTerm === "" ? (
          <>
            <div className="text-secondary mb-2 mt-5">Popular Search Terms</div>
            <button onClick={() => handlePopularClick("phones")}>phones</button>
            <button onClick={() => handlePopularClick("laptops")}>
              laptops
            </button>
            <button onClick={() => handlePopularClick("headphones")}>
              headphones
            </button>
            <button onClick={() => handlePopularClick("watches")}>
              watches
            </button>
          </>
        ) : (
          <div className="search-results mt-4">
            {filteredResults.length > 0 ? (
              filteredResults.map((item) => (
                <div
                  key={item.id}
                  className="search-result-item"
                  onClick={(e) => handleResultClick(e, item.productName)}
                >
                  {/* Product Image */}
                  <img
                    src={item.productImages[0]} // Display the first image
                    alt={item.productName}
                  />
                  {/* Product Name */}
                  <span>{item.productName}</span>
                </div>
              ))
            ) : (
              <div className="text-muted">No results found.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
