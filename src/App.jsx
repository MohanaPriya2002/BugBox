import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import PostForm from "./pages/PostForm";
import LandingPage from "./pages/LandingPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import Blogs from "./components/Blogs/Blogs";
import BlogContentPage from "./pages/BlogContentPage";
import Shop from "./pages/Shop";
import ShopItemDetailsPage from "./pages/ShopItemDetailsPage";
import CartPage from "./pages/CartPage";
import { AuthProvider } from "./context/AuthContext";
import PrivateRoute from "./components/Blogs/PrivateRoute";
import NewPostForm from "./pages/PostForm";
import LoginForm from "./pages/BlogAdminLogin";
import BlogAdminSignup from "./pages/BlogAdminSignup";
import AdminDashboard from "./components/Blogs/AdminDashboard";
import EditBlogPost from "./pages/EditBlogsPost";

const App = () => {
  const [cart, setCart] = useState([]);

  return (
    <div>
      <AuthProvider>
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
          <Route path="/admin-signup" element={<BlogAdminSignup />}></Route>
          <Route
            path="/new-post"
            element={
              <PrivateRoute>
                <NewPostForm></NewPostForm>
              </PrivateRoute>
            }
          />
          <Route path="/admin-login" element={<LoginForm />} />
          <Route path="/admin-dashboard"  element={
              <PrivateRoute>
                <AdminDashboard></AdminDashboard>
              </PrivateRoute>
            }></Route>
          <Route path="/edit-blog" element={<EditBlogPost/>}></Route>
        </Routes>
      </AuthProvider>
    </div>
  );
};

export default App;
