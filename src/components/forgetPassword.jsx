import React, { useState } from "react";
import '../css/forgetPassword.css';

const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault()
    setMessage("If this email is registered, you will receive a reset link.");
  };

  return (
    <div className="forget-password-page">
      <div className="container vh-100">
        <div className="d-flex justify-content-center mt-5">
          <div className="forget-password-box">
            <h2>Reset Your Password</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Enter your email to receive reset instructions</label>
                <input type="email" id="email" className="form-control" placeholder="Email address or mobile number"
                  value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary">Send Reset Link</button>
            </form>
            {message && <div className="alert alert-secondary mt-3">{message}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
