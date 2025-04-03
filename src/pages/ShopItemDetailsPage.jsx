import React from "react";
import { useParams } from "react-router";
import { shopItems } from "../DummyData";

import ShopItemCarousel from "../components/ShopItemCarousel.jsx/ShopItemCarousel";
import ShopItemDetails from "../components/ShopItemDetails.jsx/ShopItemDetails";
import Accordian from "../components/Accordian/Accordian";
import ShopNavbar from "../components/ShopNavbar/ShopNavbar";

const ShopItemDetailsPage = ({ setCart, cart }) => {
  const { sku } = useParams();

  const item = shopItems.find((item) => item.SKU === sku);

  return (
    <div>
      <ShopNavbar />

      <div className="flex justify-center">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-4 p-8 w-full max-w-[1800px]">
          <ShopItemCarousel images={item.images} />
          <ShopItemDetails item={item} setCart={setCart} cart={cart} />
        </div>
      </div>

      <div className="p-12">
        <Accordian
          question="KEY FEATURES"
          answer={
            <ul>
              {item.features.map((feature, index) => (
                <li key={`feature-${index}`} className="my-4">
                  {feature}
                </li>
              ))}
            </ul>
          }
        />

        <Accordian
          question="WHAT'S IN THE BOX"
          answer={
            <ul>
              {item.inTheBox.map((boxItem, index) => (
                <li key={`box-${index}`}>{boxItem}</li>
              ))}
            </ul>
          }
        />
      </div>
    </div>
  );
};

export default ShopItemDetailsPage;
