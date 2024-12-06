import React from "react";
import Navbar from "../components/Navbar/Navbar";
import bgImage from "../images/shop.jpg";
import ShopFilter from "../components/ShopFilter.jsx/ShopFilter";

const Shop = () => {
  return (
    <>
      <Navbar />

      {/* header */}
      <div
        style={{ backgroundImage: `url(${bgImage})` }}
        className="h-48 md:h-96 bg-center flex justify-center items-center"
      >
        <h1 className="text-white text-4xl md:text-8xl font-semibold">SHOP</h1>
      </div>

      {/* filters */}
      <div>
        <ShopFilter />
      </div>
    </>
  );
};

export default Shop;
