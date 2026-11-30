import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../authentication/firebase"; // Make sure your firebase config is correct
import '../css/log.css';

const Login = () => {
  const [email, setEmail] = useState(""); // Email input state
  const [password, setPassword] = useState(""); // Password input state
  const [error, setError] = useState(""); // Error message state
  const navigate = useNavigate(); // For redirecting after login

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevent page reload when submitting form
    setError(""); // Clear previous errors

    try {
      await signInWithEmailAndPassword(auth, email, password); // Try Firebase login
      navigate("/store"); // If successful, redirect to store
    } catch (err) {
      setError("Invalid email address or password!");
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center my-5">
        <div className="col-lg-7 text-center text-lg-start">
          <h1 className="fw-bold">
            <span className="display-2 fst-italic">SG</span> Store
          </h1>
          <h2 className="">
            SG Store helps you discover and enjoy cutting-edge electronics that empower your everyday life.
          </h2>
        </div>

        <div className="col-lg-5 d-flex justify-content-center my-3">
          <form className="card logIn-card p-4" style={{ maxWidth: '420px', width: '100%' }} onSubmit={handleLogin}>
            <div>
              <label htmlFor="email"></label>
              <input
                id="email"
                className="form-control"
                type="text"
                placeholder="Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password"></label>
              <input
                id="password"
                className="form-control"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* Show Error if exists */}
            {error && (
              <div className="alert alert-danger py-1" role="alert">
                {error}
              </div>
            )}

            <button type="submit" className="btn btn-lg btn-dark text-white w-100 mb-3 mt-2">
              Log in
            </button>

            <div>
              <Link to="/forgetPassword" className="custom-link">
                Have you forgotten your password?
              </Link>
            </div>

            <hr />

            <Link to='/signup'>
              <button type="button" className="btn btn-lg btn-light border-dark text-dark w-100 mt-1 mb-3">
                Create new account
              </button>
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
