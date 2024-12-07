import React from "react";

const ShopItemDetails = ({ item }) => {
  return (
    <div className="flex flex-col items-center md:items-start bg-[#FAFAFA] p-6">
      <h1 className="font-bold uppercase text-lg">{item.title}</h1>
      <h1 className="uppercase text-gray-500">{item.description}</h1>
      <h1 className="mb-6">{`SKU: ${item.SKU}`}</h1>
      <p className="text-[#A99A74]">{item.price}</p>

      <hr className="w-full my-4" />

      <p className="mb-4">{item.about}</p>

      <div className="flex items-center gap-4 mb-2 mt-auto mb-8 ">
        <div className="bg-green-500 h-3 aspect-square rounded-full" />
        <p>In stock, ready to ship</p>
      </div>

      <button className="border rounded-md border-black w-full p-4">
        ADD TO CART
      </button>
    </div>
  );
};

export default ShopItemDetails;
