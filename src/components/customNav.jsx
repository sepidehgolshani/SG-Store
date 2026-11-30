import { Link } from "react-router-dom";
import { useState, useContext, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingCart,
  faUser,
  faSearch,
  faTimes,
  faHeart,
  faBox,
} from "@fortawesome/free-solid-svg-icons";
import { StoreContext } from "../context/storeContext";
import SearchBar from "./searchBar";
import "../css/customNav.css";
import { Products } from "../data/products";
import { useNavigate } from "react-router-dom";

import logo from "../assets/images/logo.png"

import { auth } from "../authentication/firebase";
import { onAuthStateChanged } from "firebase/auth";

const CustomNav = () => {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null); // NEW: user state

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });

    return () => unsubscribe(); // Clean up listener
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        !event.target.closest(".search-bar") &&
        !event.target.closest(".navbar-icons")
      ) {
        setSearchOpen(false);
      }
    };

    if (searchOpen) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [searchOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0 && searchOpen) {
        setSearchOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [searchOpen]);

  const toggleMenu = () => {
    setOpen((prevOpen) => {
      const newOpenState = !prevOpen;
      if (newOpenState) {
        setSearchOpen(false);
      }
      return newOpenState;
    });
  };

  const toggleSearch = (event) => {
    if (event?.stopPropagation) {
      event.stopPropagation();
    }
    setSearchOpen((prev) => {
      const newSearchOpenState = !prev;
      if (newSearchOpenState) {
        setOpen(false);
      }
      return newSearchOpenState;
    });
  };

  const closeMenu = () => {
    setOpen(false);
  };

  const { cartItems } = useContext(StoreContext);
  const itemCount = cartItems?.reduce(
    (prev, current) => prev + current.count,
    0,
  );

  return (
    <div className={`container-fluid ${searchOpen ? "search-active" : ""}`}>
      {searchOpen && (
        <div
          className="search-overlay"
          onClick={() => setSearchOpen(false)}
        ></div>
      )}

      {open && <div className="navbar-overlay" onClick={closeMenu}></div>}

      <nav className="navbar navbar-light navbar-expand-lg mx-1">
        <a href="/" className="navbar-brand">
          <img
            src={logo}
            alt="SG Store Logo"
            className="brand-logo"
          />
        </a>
        <button
          onClick={toggleMenu}
          className="navbar-toggler order-1 navbar-icons"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={open ? "true" : "false"}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${open ? "show" : ""}`}
          id="navbarNav"
        >
          {open && (
            <button
              className="navbar-icons close-button d-lg-none ms-auto btn-lg"
              onClick={closeMenu}
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>
          )}

          <ul className="navbar-nav ms-auto flex-lg-row-reverse me-2">
            <li className="nav-item nav-item-heading">
              <Link to="/" className="nav-link" onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li className="nav-item nav-item-heading">
              <Link to="/store" className="nav-link" onClick={closeMenu}>
                Store
              </Link>
            </li>
            <li className="nav-item nav-item-heading">
              <Link to="/about" className="nav-link" onClick={closeMenu}>
                About Us
              </Link>
            </li>
            <li className="nav-item nav-item-heading">
              <Link to="/contact" className="nav-link" onClick={closeMenu}>
                Contact Us
              </Link>
            </li>

            {open && (
              <div className="ms-3 fw-bold text-black">
                <li className="nav-item mt-5">
                  <Link
                    to="/favorites"
                    className="nav-link"
                    onClick={closeMenu}
                  >
                    <FontAwesomeIcon icon={faHeart} className="me-2" />
                    Favorites
                  </Link>
                </li>

                <li className="nav-item ">
                  <Link
                    to="/shoppingCart"
                    className="nav-link"
                    onClick={closeMenu}
                  >
                    <FontAwesomeIcon icon={faShoppingCart} className="me-2" />
                    Bag
                  </Link>
                </li>
                <li className="nav-item ">
                  <Link to="/orders" className="nav-link" onClick={closeMenu}>
                    <FontAwesomeIcon icon={faBox} className="me-2" />
                    Orders
                  </Link>
                </li>
                <div className="mt-5">
                  {!currentUser ? (
                    <>
                      <p className="text-secondary">
                        Become a SG store Member for the best products.
                      </p>
                      <Link
                        to="/signup"
                        className="btn btn-dark rounded-pill py-2 px-3 me-2 mt-1"
                        onClick={closeMenu}
                      >
                        Join Us
                      </Link>
                      <Link
                        to="/login"
                        className="btn btn-light rounded-pill py-2 px-3"
                        onClick={closeMenu}
                      >
                        Sign In
                      </Link>
                    </>
                  ) : (
                    <button
                      onClick={() => {
                        auth.signOut();
                        closeMenu();
                        navigate("/login");
                      }}
                      className="btn btn-dark rounded-pill py-2 px-3"
                    >
                      Sign Out
                    </button>
                  )}
                </div>
              </div>
            )}
          </ul>
        </div>

        <ul className="navbar-nav d-flex flex-row gap-2 ms-auto">
          <li className="nav-item">
            <button className="navbar-icons" onClick={toggleSearch}>
              <FontAwesomeIcon icon={faSearch} />
            </button>
          </li>
          <li className="nav-item">
            <Link
              to={currentUser ? "/userProfile" : "/login"}
              className="navbar-icons"
              onClick={() => setSearchOpen(false)}
            >
              <FontAwesomeIcon icon={faUser} />
            </Link>
          </li>
          <li className="nav-item">
            <Link
              to="/shoppingCart"
              className="navbar-icons position-relative"
              onClick={() => setSearchOpen(false)}
            >
              <FontAwesomeIcon icon={faShoppingCart} />
              {itemCount > 0 && (
                <span className="cart-items-count">{itemCount}</span>
              )}
            </Link>
          </li>
        </ul>
      </nav>

      {searchOpen && <SearchBar onClose={toggleSearch} products={Products} />}
    </div>
  );
};

export default CustomNav;
