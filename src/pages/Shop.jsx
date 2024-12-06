import React from "react";
import Navbar from "../components/Navbar/Navbar";
import bgImage from "../images/shop.jpg";

const Shop = () => {
  return (
    <>
      <Navbar />
      <div
        style={{ backgroundImage: `url(${bgImage})` }}
        className="h-48 md:h-96 bg-center flex justify-center items-center"
      >
        <h1 className="text-white text-8xl font-semibold">SHOP</h1>
      </div>
    </>
  );
};

export default Shop;
