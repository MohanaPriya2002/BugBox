import React from "react";
import { useNavigate } from "react-router";

const ShopItemPreview = ({ item, index }) => {
  const navigate = useNavigate();
  return (
    <>
      <div
        onClick={() => navigate(`/shop/${item.SKU}`)}
        className="flex flex-col justify-center items-center p-2 cursor-pointer"
      >
        <img className="w-full max-h-96 mb-4" src={item.images[0]} alt="" />
        <h1 className="text-2xl font-bold">{item.title}</h1>
        <p className="text-gray-500 text-lg">{item.description}</p>
        <p className="text-[#A99A74] text-lg">{item.price}</p>
      </div>
    </>
  );
};

export default ShopItemPreview;
