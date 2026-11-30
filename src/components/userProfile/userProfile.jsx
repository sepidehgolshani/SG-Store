import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { auth, db } from "../../authentication/firebase";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookmark } from "@fortawesome/free-regular-svg-icons";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import UserPhoneNo from "./userPhoneNo";
import UserPassword from "./userPassword";
import UserAddress from "./userAddress";

const UserProfile = () => {
  const navigate = useNavigate();

  const [showAccountDetails, setShowAccountDetails] = useState(false);
  const [userEmail, setUserEmail] = useState(null);
  const [phone, setPhone] = useState(null);
  const [address, setAddress] = useState(null);
  const [isPhoneEditing, setIsPhoneEditing] = useState(false);
  const [showPasswordSection, setShowPasswordSection] = useState(false);
  const [showAddressSection, setShowAddressSection] = useState(false);

  // Listen for auth changes and redirect to login if signed out
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUserEmail(user.email);
        const userRef = doc(db, "users", user.uid);
        try {
          const docSnap = await getDoc(userRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            setPhone(data.phone || null);
            setAddress(data.fullAddress || null);
          }
        } catch (error) {
          console.error("Error getting user document:", error);
        }
      } else {
        // User is signed out
        navigate("/login");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const toggleAccountDetails = () => {
    setShowAccountDetails((prev) => !prev);
  };

  const handleAddressClick = () => {
    setShowAddressSection((prev) => !prev);
    setIsPhoneEditing(false);
    setShowPasswordSection(false);
  };

  const handlePhoneClick = () => {
    setIsPhoneEditing((prev) => !prev);
    setShowPasswordSection(false);
    setShowAddressSection(false);
  };

  const handlePasswordClick = () => {
    setShowPasswordSection((prev) => !prev);
    setIsPhoneEditing(false);
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      // navigate will happen automatically from useEffect
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  return (
    <div className="container px-4 my-3">
      <ul className="list-unstyled">
        <li>
          <Link
            to="/userProfile"
            className="text-dark text-decoration-none"
            onClick={toggleAccountDetails}
          >
            <p className="fs-3">MY PROFILE</p>
          </Link>
        </li>

        {!showAccountDetails ? (
          <>
            <li
              className="mt-4 pt-2"
              style={{ cursor: "pointer" }}
              onClick={toggleAccountDetails}
            >
              ACCOUNT
            </li>
            <li className="mt-4">
              <Link to="/favorites" className="text-dark text-decoration-none">
                Favorites <FontAwesomeIcon icon={faBookmark} className="ms-2" />
              </Link>
            </li>
            <li className="mt-4">
              <Link
                to="/shoppingCart"
                className="text-dark text-decoration-none"
              >
                MY BAG{" "}
                <FontAwesomeIcon icon={faShoppingCart} className="ms-2" />
              </Link>
            </li>
            <li className="mt-4">
              <Link to="/contact" className="text-dark text-decoration-none">
                HELP
              </Link>
            </li>
          </>
        ) : (
          <ul className="list-unstyled">
            {/* Address */}
            <li
              className="mt-3 pt-2"
              style={{ cursor: "pointer", maxWidth: "250px" }}
              onClick={handleAddressClick}
            >
              ADDRESS
              {!showAddressSection && (
                <>
                  {address ? (
                    <p className="mb-0">{address}</p>
                  ) : (
                    <p className="mb-0 small-label">ADD ADDRESS</p>
                  )}
                </>
              )}
            </li>
            {showAddressSection && (
              <UserAddress
                address={address}
                onClose={() => setShowAddressSection(false)}
                onSave={setAddress}
              />
            )}

            {/* Email */}
            <li className="mt-4">
              EMAIL
              {userEmail ? (
                <p className="mb-0">{userEmail}</p>
              ) : (
                <p className="mb-0">Loading...</p>
              )}
            </li>

            {/* Phone */}
            <li
              className="mt-4"
              style={{ cursor: "pointer" }}
              onClick={handlePhoneClick}
            >
              PHONE
              {!isPhoneEditing && (
                <>
                  {phone ? (
                    <p className="mb-0">+90 {phone}</p>
                  ) : (
                    <p className="mb-0 small-label">ADD PHONE NUMBER</p>
                  )}
                </>
              )}
            </li>
            {isPhoneEditing && (
              <UserPhoneNo
                phone={phone}
                setPhone={setPhone}
                isPhoneEditing={isPhoneEditing}
                setIsPhoneEditing={setIsPhoneEditing}
              />
            )}

            {/* Password */}
            <li
              className="mt-4"
              style={{ cursor: "pointer" }}
              onClick={handlePasswordClick}
            >
              PASSWORD
              {!showPasswordSection && <p className="mb-0">***********</p>}
            </li>
            {showPasswordSection && (
              <UserPassword onClose={() => setShowPasswordSection(false)} />
            )}

            {/* Sign Out */}
            <button
              onClick={handleSignOut}
              className="btn btn-dark rounded-0 mt-4 py-1"
              style={{ minWidth: "250px" }}
            >
              SIGN OUT
            </button>
          </ul>
        )}
      </ul>
    </div>
  );
};

export default UserProfile;
