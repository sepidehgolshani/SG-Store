import React, { useState } from "react";
import useWindowDimensions from "../hooks/useWindowDimensions";
import { Modal, Button } from "react-bootstrap";
import { auth } from "../authentication/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

import "../css/signup.css";

const Signup = () => {
  const { width } = useWindowDimensions();
  const isMobile = width < 430;

  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [modalFirstName, setModalFirstName] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!firstName.trim()) newErrors.firstName = "First name is required.";
    if (!lastName.trim()) newErrors.lastName = "Surname is required.";
    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) newErrors.email = "Invalid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else {
      const passwordRegex =
        /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
      if (!passwordRegex.test(password)) {
        newErrors.password =
          "Password must be at least 6 characters, include one number, one uppercase letter, and one special character.";
      }
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    const day = document.getElementById("day").value;
    const month = document.getElementById("month").value;
    const year = document.getElementById("year").value;
    if (!day || !month || !year) {
      newErrors.dob = "Please select your date of birth.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setModalFirstName(firstName); // Store first name for the modal
      setShowModal(true);

      // Automatically close modal and navigate after 2 seconds
      setTimeout(() => {
        setShowModal(false); // Close modal
        navigate("/store"); // Redirect to store page
      }, 2000);

      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setErrors({});
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setErrors({ email: "The email address is already in use." });
      } else {
        setErrors({ email: "An error occurred. Please try again." });
      }
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    navigate("/store");
  };

  return (
    <div className="container-fluid d-flex justify-content-center mb-5 mt-3">
      <div
        className="card signUp-card px-4 pt-3"
        style={{ maxWidth: "420px", width: "100%" }}
      >
        <h3 className="text-center fw-bold">Create new account</h3>
        <p className="text-center text-secondary">It's quick and easy.</p>
        <hr className="mt-0" />
        <form onSubmit={handleSignup}>
          <div className="row mb-3 mt-2">
            <div className="col-6">
              <input
                type="text"
                id="firstName"
                className="form-control"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              {errors.firstName && (
                <div className="text-danger small">{errors.firstName}</div>
              )}
            </div>
            <div className="col-6">
              <input
                type="text"
                id="lastName"
                className="form-control"
                placeholder="Surname"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
              {errors.lastName && (
                <div className="text-danger small">{errors.lastName}</div>
              )}
            </div>
          </div>

          <div style={{ color: "grey", fontSize: "12px" }}>Date of birth:</div>
          <div className="row mb-1">
            <div className="col-4">
              <select id="day" className="form-select" defaultValue="">
                <option value="" disabled hidden={!isMobile}>
                  {!isMobile ? "Day" : ""}
                </option>
                {[...Array(31).keys()].map((i) => (
                  <option key={i} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
              {isMobile && (
                <label htmlFor="day" className="small-label">
                  Day
                </label>
              )}
            </div>
            <div className="col-4">
              <select id="month" className="form-select" defaultValue="">
                <option value="" disabled hidden={!isMobile}>
                  {!isMobile ? "Month" : ""}
                </option>
                {[
                  "Jan",
                  "Feb",
                  "Mar",
                  "Apr",
                  "May",
                  "Jun",
                  "Jul",
                  "Aug",
                  "Sep",
                  "Oct",
                  "Nov",
                  "Dec",
                ].map((month, index) => (
                  <option key={index} value={index + 1}>
                    {month}
                  </option>
                ))}
              </select>
              {isMobile && (
                <label htmlFor="month" className="small-label">
                  Month
                </label>
              )}
            </div>
            <div className="col-4">
              <select id="year" className="form-select" defaultValue="">
                <option value="" disabled hidden={!isMobile}>
                  {!isMobile ? "Year" : ""}
                </option>
                {[...Array(120).keys()].reverse().map((i) => (
                  <option key={i} value={1905 + i}>
                    {1905 + i}
                  </option>
                ))}
              </select>
              {isMobile && (
                <label htmlFor="year" className="small-label">
                  Year
                </label>
              )}
            </div>
          </div>
          {errors.dob && (
            <div className="text-danger small mb-2">{errors.dob}</div>
          )}

          <div style={{ color: "grey", fontSize: "12px" }}>Gender:</div>
          <div className="mb-3 d-flex gap-3">
            <div className="form-check custom-check">
              <label className="form-check-label" htmlFor="male">
                Male
              </label>
              <input
                className="form-check-input"
                type="radio"
                id="male"
                name="gender"
                value="male"
              />
            </div>
            <div className="form-check custom-check">
              <label className="form-check-label" htmlFor="female">
                Female
              </label>
              <input
                className="form-check-input"
                type="radio"
                id="female"
                name="gender"
                value="female"
              />
            </div>
          </div>

          <div className="mb-2">
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="on"
            />
            {errors.email && (
              <div className="text-danger small">{errors.email}</div>
            )}
          </div>

          <div className="mb-2">
            <input
              type="password"
              className="form-control"
              id="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && (
              <div className="text-danger small">{errors.password}</div>
            )}
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              id="confirmPassword"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            {errors.confirmPassword && (
              <div className="text-danger small">{errors.confirmPassword}</div>
            )}
          </div>

          <button type="submit" className="btn btn-dark text-white w-100 mb-3">
            Sign Up
          </button>
        </form>
        <div className="text-center">
          <p>
            Already have an account? <a href="/login">Login</a>
          </p>
        </div>
      </div>

      <Modal
        show={showModal}
        onHide={handleCloseModal}
        centered
        backdrop="static"
        keyboard={false}
      >
        <Modal.Body className="text-center">
          <h5>{`Hello ${modalFirstName}, Welcome to SG Store!`}</h5>
        </Modal.Body>
        <Modal.Footer className="justify-content-center">
          <Button variant="dark" onClick={handleCloseModal}>
            Continue
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Signup;
