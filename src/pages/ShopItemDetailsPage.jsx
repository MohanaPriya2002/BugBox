import React from "react";
import { useParams } from "react-router";
import { shopItems } from "../DummyData";
import Navbar from "../components/Navbar/Navbar";
import ShopItemCarousel from "../components/ShopItemCarousel.jsx/ShopItemCarousel";
import ShopItemDetails from "../components/ShopItemDetails.jsx/ShopItemDetails";
import Accordian from "../components/Accordian/Accordian";

const ShopItemDetailsPage = () => {
  const { sku } = useParams();

  const item = shopItems.find((item) => item.SKU === sku);
  return (
    <div>
      <Navbar />

      <div className="flex justify-center">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-4 p-8 w-full max-w-[1800px]">
          <ShopItemCarousel images={item.images} />
          <ShopItemDetails item={item} />
        </div>
      </div>

      <div className="p-8 ">
        <Accordian
          question="KEY FEATURES"
          answer={item.features.map((feature, index) => (
            <li className="my-4">{feature}</li>
          ))}
        />

        <Accordian
          question="WHAT'S IN THE BOX"
          answer={item.inTheBox.map((item, index) => (
            <li>{item}</li>
          ))}
        />
      </div>
    </div>
  );
};

export default ShopItemDetailsPage;
