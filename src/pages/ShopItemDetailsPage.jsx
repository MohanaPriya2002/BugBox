import React from "react";
import { useParams } from "react-router";
import { shopItems } from "../DummyData";
import Navbar from "../components/Navbar/Navbar";
import ShopItemCarousel from "../components/ShopItemCarousel.jsx/ShopItemCarousel";
import ShopItemDetails from "../components/ShopItemDetails.jsx/ShopItemDetails";

const ShopItemDetailsPage = () => {
  const { sku } = useParams();

  const item = shopItems.find((item) => item.SKU === sku);
  return (
    <div>
      <Navbar />

      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-4">
        <ShopItemCarousel images={item.images} />
        <ShopItemDetails item={item} />
      </div>
    </div>
  );
};

export default ShopItemDetailsPage;
