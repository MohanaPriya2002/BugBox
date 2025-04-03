import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import Blogs from "./components/Blogs/Blogs";
import BlogContentPage from "./pages/BlogContentPage";
import Shop from "./pages/Shop";
import ShopItemDetailsPage from "./pages/ShopItemDetailsPage";
import CartPage from "./pages/CartPage";

import useFetch from "./hooks/useFetch";

const App = () => {
  const [cart, setCart] = useState([]);
  // const { data } = useFetch("http://localhost:1337/api/blogs?populate=*");

  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/shop" element={<Shop />} />
        <Route
          path="/shop/:sku"
          element={<ShopItemDetailsPage setCart={setCart} cart={cart} />}
        />
        <Route path="/cart" element={<CartPage cart={cart} />} />

        <Route path="/blogs" element={<Blogs blogs={{ data: [] }} />} />
        <Route
          path="/blog/:id"
          element={<BlogContentPage blogs={{ data: [] }} />}
        />
      </Routes>
    </div>
  );
};

export default App;
