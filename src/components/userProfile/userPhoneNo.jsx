import "../../css/userProfile.css";
import React, { useState } from "react";
// Firebase imports for Firestore
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../authentication/firebase"; // Firebase Firestore instance
import { auth } from "../../authentication/firebase"; // Firebase Auth instance

const UserPhoneNo = ({
  phone,
  setPhone,
  isPhoneEditing,
  setIsPhoneEditing,
}) => {
  const [newPhoneNumber, setNewPhoneNumber] = useState("");

  // Handle saving the new phone number to Firestore
  const handlePhoneSubmit = async () => {
    if (newPhoneNumber) {
      setPhone(newPhoneNumber); // Update UI state

      const user = auth.currentUser;
      if (user) {
        const userRef = doc(db, "users", user.uid); // Get user document reference
        try {
          await setDoc(userRef, { phone: newPhoneNumber }, { merge: true }); // Save new phone to Firestore
          setIsPhoneEditing(false); // Close edit mode
          setNewPhoneNumber(""); // Clear input
        } catch (error) {
          console.error("Error saving phone number:", error);
        }
      }
    }
  };

  // Rendered JSX for phone number editing
  return (
    <div className="mt-2">
      <div className="d-flex align-items-center mb-3 mt-3">
        <div>
          <label htmlFor="prefix" className="form-label small-label mb-0">
            PREFIX
          </label>
          <span className="input-group-text input-underline" id="prefix">
            +90
          </span>
        </div>

        <div className="ms-2">
          <label
            htmlFor="newPhoneNumber"
            className="form-label small-label mb-0"
          >
            NEW PHONE NUMBER
          </label>
          <input
            type="text"
            className="form-control input-underline underline-dark small-placeholder"
            id="newPhoneNumber"
            value={newPhoneNumber}
            onChange={(e) => setNewPhoneNumber(e.target.value)} // Update input value
            placeholder="Enter phone number"
          />
        </div>
      </div>

      <button
        onClick={handlePhoneSubmit}
        className="btn btn-outline-dark rounded-0 py-1"
        style={{ width: "250px" }}
      >
        {phone ? "UPDATE PHONE NUMBER" : "ADD PHONE NUMBER"}
      </button>
    </div>
  );
};

export default UserPhoneNo;
