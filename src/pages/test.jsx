import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import "../css/customNav.css"; // Import your styles

const SearchBar = ({ onClose, products }) => {
  const [searchTerm, setSearchTerm] = useState(""); // Local state for search input
  const navigate = useNavigate(); // Hook for navigation

  // Handles submitting search term, updating URL with query
  const handleSearchSubmit = (term) => {
    setSearchTerm(term);
    // Navigate to Store page with the query parameter `q`
    navigate(`/store?q=${term}`);
  };

  // Handles clicking a popular term
  const handlePopularClick = (term) => {
    handleSearchSubmit(term);
  };

  // Filter products based on the search term
  const filteredResults = searchTerm
    ? products.filter(
        (product) =>
          product.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  // Handle clicking a search result
  const handleResultClick = (e, term) => {
    if (e && e.stopPropagation) {
      e.stopPropagation(); // Prevent event bubbling only if event is defined
    }
    handleSearchSubmit(term); // Navigate to Store page with search term
    onClose(); // Close the search bar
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
            onChange={(e) => setSearchTerm(e.target.value)} // Update search term on input change
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearchSubmit(searchTerm); // Trigger search on Enter key
            }}
          />
        </div>

        <button className="close-search" onClick={onClose}>
          <span>Cancel</span>
        </button>
      </div>

      <div className="mt-5 popular-search">
        {searchTerm === "" ? (
          <>
            <div className="text-secondary mb-2">Popular Search Terms</div>
            <button onClick={() => handlePopularClick("phones")}>phones</button>
            <button onClick={() => handlePopularClick("laptops")}>laptops</button>
            <button onClick={() => handlePopularClick("headphones")}>headphones</button>
            <button onClick={() => handlePopularClick("watches")}>watches</button>
          </>
        ) : (
          <div className="search-results">
            {/* Display search results dynamically */}
            {filteredResults.length > 0 ? (
              filteredResults.map((item) => (
                <div
                  key={item.id}
                  className="search-result-item"
                  onClick={(e) => handleResultClick(e, item.productName)} // Pass event and term to handleResultClick
                >
                  {item.productName}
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



