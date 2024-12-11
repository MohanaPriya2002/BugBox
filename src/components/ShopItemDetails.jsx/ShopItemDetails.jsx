import React, { useState, useEffect } from "react";

const ShopItemDetails = ({ item, setCart, cart }) => {
  const handleClick = () => {
    if (isInCart) {
      setCart(cart.filter((cartItem) => cartItem.SKU !== item.SKU));
    } else {
      setCart((prev) => [...prev, item]);
    }
  };

  const [isInCart, setIsInCart] = useState(false);

  useEffect(() => {
    const checkCart = cart.some((cartItem) => cartItem.SKU === item.SKU);
    setIsInCart(checkCart);
  }, [cart, item]);

  return (
    <div className="flex flex-col items-center md:items-start bg-[#FAFAFA] p-6">
      <h1 className="font-bold uppercase text-lg">{item.title}</h1>
      <h1 className="uppercase text-gray-500">{item.description}</h1>
      <h1 className="mb-6">{`SKU: ${item.SKU}`}</h1>
      <p className="text-[#A99A74]">{item.price}</p>

      <hr className="w-full my-4" />

      <p className="mb-4">{item.about}</p>

      <div className="flex items-center gap-4  mt-auto mb-8 ">
        <div className="bg-green-500 h-3 aspect-square rounded-full" />
        <p>In stock, ready to ship</p>
      </div>

      <button
        onClick={handleClick}
        className="border rounded-md border-black w-full p-4"
      >
        {isInCart ? "REMOVE FROM CART" : "ADD TO CART"}
      </button>
    </div>
  );
};

export default ShopItemDetails;
