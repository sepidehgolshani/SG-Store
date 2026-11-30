import React, { useState, useEffect } from "react";
import { auth, db } from "../../authentication/firebase";
import { doc, setDoc, getDoc, updateDoc } from "firebase/firestore";

const UserAddress = ({ onClose, onSave }) => {
  const [address, setAddress] = useState("");
  const [address2, setAddress2] = useState("");
  const [city, setCity] = useState("");
  const [town, setTown] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [region, setRegion] = useState("");
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    const fetchAddress = async () => {
      const user = auth.currentUser;
      if (!user) return;
      const userRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(userRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setAddress(data.address || "");
        setAddress2(data.address2 || "");
        setCity(data.city || "");
        setTown(data.town || "");
        setPostalCode(data.postalCode || "");
        setRegion(data.region || "");
      }
    };
    fetchAddress();
  }, []);

  const handleSave = async () => {
    const errors = {};
    if (!address) errors.address = "Address is required.";
    if (!city) errors.city = "City is required.";
    if (!town) errors.town = "Town is required.";
    if (!postalCode) errors.postalCode = "Postal code is required.";
    if (!region) errors.region = "Region is required.";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors({});

    const user = auth.currentUser;
    if (!user) {
      console.error("No authenticated user found.");
      return;
    }
    const userRef = doc(db, "users", user.uid);

    // Build the full address string *before* using it
    const fullAddress = `${region}, ${city}, ${town}, ${address}${
      address2 ? ", " + address2 : ""
    }, PC: ${postalCode}`;

    const data = {
      email: user.email,
      address,
      address2,
      city,
      town,
      postalCode,
      region,
      fullAddress, // now correctly defined
    };

    try {
      const docSnap = await getDoc(userRef);
      if (docSnap.exists()) {
        await updateDoc(userRef, data);
      } else {
        await setDoc(userRef, data);
      }
      console.log("Address saved successfully.");
      if (onSave) onSave(fullAddress); // pass fullAddress up
      onClose();
    } catch (error) {
      console.error("Error saving address:", error);
    }
  };

  return (
    <div className="user-address mt-2">
      {/* City and Town */}
      <div className="row g-3 mb-3">
        <div className="col-md-4">
          <label htmlFor="city" className="small-label">
            CITY
          </label>
          <input
            type="text"
            id="city"
            className="form-control form-control-sm input-underline small-placeholder"
            placeholder="Enter your city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          {formErrors.city && (
            <small className="text-danger d-block mt-1">
              {formErrors.city}
            </small>
          )}
        </div>
        <div className="col-md-4">
          <label htmlFor="town" className="small-label">
            TOWN
          </label>
          <input
            type="text"
            id="town"
            className="form-control form-control-sm input-underline small-placeholder"
            placeholder="Enter your town"
            value={town}
            onChange={(e) => setTown(e.target.value)}
          />
          {formErrors.town && (
            <small className="text-danger d-block mt-1">
              {formErrors.town}
            </small>
          )}
        </div>
      </div>

      {/* Address and Address 2 */}
      <div className="row g-3 mb-3">
        <div className="col-md-4">
          <label htmlFor="address" className="small-label">
            ADDRESS
          </label>
          <input
            type="text"
            id="address"
            className="form-control form-control-sm input-underline small-placeholder"
            placeholder="Enter your address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          {formErrors.address && (
            <small className="text-danger d-block mt-1">
              {formErrors.address}
            </small>
          )}
        </div>
        <div className="col-md-4">
          <label htmlFor="address2" className="small-label">
            ADDRESS 2 (Optional)
          </label>
          <input
            type="text"
            id="address2"
            className="form-control form-control-sm input-underline small-placeholder"
            placeholder="Optional"
            value={address2}
            onChange={(e) => setAddress2(e.target.value)}
          />
        </div>
      </div>

      {/* Postal Code and Region */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <label htmlFor="postalCode" className="small-label">
            POSTAL CODE
          </label>
          <input
            type="text"
            id="postalCode"
            className="form-control form-control-sm input-underline small-placeholder"
            placeholder="Enter your postal code"
            value={postalCode}
            onChange={(e) => setPostalCode(e.target.value)}
          />
          {formErrors.postalCode && (
            <small className="text-danger d-block mt-1">
              {formErrors.postalCode}
            </small>
          )}
        </div>
        <div className="col-md-4">
          <label htmlFor="region" className="small-label">
            REGION
          </label>
          <input
            type="text"
            id="region"
            className="form-control form-control-sm input-underline small-placeholder"
            placeholder="Enter your region"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          />
          {formErrors.region && (
            <small className="text-danger d-block mt-1">
              {formErrors.region}
            </small>
          )}
        </div>
      </div>

      <button
        className="btn btn-sm btn-outline-dark px-4 py-1 rounded-0"
        style={{ width: "250px" }}
        onClick={handleSave}
      >
        SAVE
      </button>
    </div>
  );
};

export default UserAddress;
