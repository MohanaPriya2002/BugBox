import React from "react";

const ShopItemDetails = ({ item }) => {
  return (
    <div className="flex flex-col justify-center items-center bg-[#FAFAFA] p-6">
      <h1 className="font-bold uppercase text-lg">{item.title}</h1>
      <h1 className="uppercase text-gray-500">{item.description}</h1>
      <h1 className="mb-6">{`SKU: ${item.SKU}`}</h1>
      <p className="text-[#A99A74]">{item.price}</p>

      <hr className="w-full my-8" />

      <button className="border rounded-md border-black w-full p-4">
        ADD TO CART
      </button>
    </div>
  );
};

export default ShopItemDetails;
