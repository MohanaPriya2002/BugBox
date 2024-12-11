import React, { useState } from "react";

const ShopItemCarousel = ({ images }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleClick = (index) => {
    setSelectedIndex(index);
  };
  return (
    <>
      <div className="flex flex-col">
        {/* display current image */}
        <img
          className="max-w-[900px] aspect-video mb-4"
          src={images[selectedIndex]}
          alt=""
        />

        {/* medium and larger screens */}
        <div className=" gap-4 hidden md:flex">
          {images.map((image, index) => (
            <img
              onClick={() => handleClick(index)}
              className="w-24"
              src={image}
              key={index}
            />
          ))}
        </div>

        {/* mobile screens */}
        <div className="flex md:hidden justify-center gap-4">
          {images.map((image, index) => (
            <div
              onClick={() => handleClick(index)}
              key={index}
              className={`${
                selectedIndex === index ? "bg-gray-800 " : "bg-gray-400"
              } rounded-full w-2 aspect-square`}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default ShopItemCarousel;
