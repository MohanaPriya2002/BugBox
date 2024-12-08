import React, { useState } from "react";
import ShopNavbar from "../components/ShopNavbar/ShopNavbar";
import bgImage from "../images/shop.jpg";
import ShopFilter from "../components/ShopFilter/ShopFilter";
import ShopItemPreview from "../components/ShopItemPreview/ShopItemPreview";

//Dummy data for shop items
import { shopItems } from "../DummyData";

const Shop = () => {
  // cart will contain an array of product SKUs
  const [cart, setCart] = useState([]);
  return (
    <>
      <ShopNavbar />

      {/* header */}
      <div
        style={{ backgroundImage: `url(${bgImage})` }}
        className="h-48 md:h-96 bg-center flex justify-center items-center"
      >
        <h1 className="text-white text-4xl md:text-8xl font-semibold">SHOP</h1>
      </div>

      {/* filters */}

      <ShopFilter />

      <div className="grid grid-cols-1 gap-x-4 md:grid-cols-3 p-4 md:p-8">
        {shopItems.map((item, index) => (
          <ShopItemPreview item={item} index={index} />
        ))}
      </div>
    </>
  );
};

export default Shop;
