// import logo from './logo.svg';
// import './App.css';
// import button from './Button.jsx';
// import ButtonUsage from './Button.jsx';
// import HelpHero from './components/NewHeader/Header.jsx';
// import Navbar from './components/Navbar/Navbar.jsx'
// import "./.././src/components/Imagelist/Imagelist.css"
// import "./.././src/components/Organisations/Organizations.css"
// import Organizations from './components/Organisations/Organizations.jsx';
// import Card from './components/Card/Card.jsx';
// import Comments from './components/Comments/Comments.jsx';
// import { Accordion } from '@mui/material';
// import AccordionUsage from './components/Accordian/Accordian.jsx';
// function App() {
//   return (
//     <div className="App">
//      <Navbar/>
//      <Hero/>
//      <Organizations/>
//      <Comments/>
//      <h2 className='mt-6' id="faq">Frequently asked questions</h2>
//      <AccordionUsage/>

//     </div>
//   );
// }

// export default App;
import React, { useState } from "react";
import LandingPage from "./pages/LandingPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import Blogs from "./components/Blogs/Blogs";
import BlogContentPage from "./components/Blogs/Blogs"
import BlogsPage from "./pages/Blogs";
import Shop from "./pages/Shop";
import { Route, Routes } from "react-router-dom";
import ShopItemDetailsPage from "./pages/ShopItemDetailsPage";
import CartPage from "./pages/CartPage";
import useFetch from "./hooks/useFetch";
const App = () => {

  // cart will contain an array of shopItem objects this should be moved to context or Redux as application grows
  const [cart, setCart] = useState([]);

let {loading,data,error} = useFetch('http://localhost:1337/api/blogs?populate=*')
if(loading) return <p>Loading..</p>
if(error) return <p>Error..</p>
//console.log(data)

  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/shop" element={<Shop />} />
        <Route
          path="/shop/:sku"
          element={<ShopItemDetailsPage setCart={setCart} cart={cart} />}
        />
        <Route path="/cart" element={<CartPage cart={cart} />} />

        {/* <Route path="/blogs" element={<BlogsPage />} /> New route */}
        <Route path="/blogs" element={<Blogs blogs={data?data:""}/>} /> 
        <Route path='/blog/:id' element={<BlogContentPage blogs={data?data:""}/>}></Route>

      </Routes>
    </div>
  );
};

export default App;
