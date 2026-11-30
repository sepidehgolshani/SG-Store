import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CustomNav from "./components/customNav";
import Footer from "./components/footer";
import Home from "./pages/home";
import Store from "./pages/store";
import About from "./pages/about";
import Contact from "./pages/contact";
import ShoppingCart from "./components/shoppingCart";
import Login from "./components/login";
import Signup from "./components/signup";
import UserProfile from "./components/userProfile/userProfile";
import { StoreContextProvider } from "./context/storeContext";
import FAQs from "./components/FAQs";
import Favorites from "./components/favorites";

const App = () => {
  return (
    <StoreContextProvider>
      <Router>
        <div className="d-flex flex-column min-vh-100">
          <CustomNav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/store" element={<Store />} />
            <Route path="/shoppingCart" element={<ShoppingCart />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/userProfile" element={<UserProfile />} />
            <Route path="/FAQs" element={<FAQs />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </StoreContextProvider>
  );
};

export default App;
