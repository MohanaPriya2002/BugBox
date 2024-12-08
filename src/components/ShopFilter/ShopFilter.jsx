import React from "react";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";

const ShopFilter = () => {
  return (
    <>
      <div className="p-6 gap-4 flex border-black items-center justify-between">
        {/* filter */}
        <div className="flex items-center gap-4 border border-black rounded-lg py-2 px-4 flex-1  md:flex-none cursor-pointer">
          <HiOutlineAdjustmentsHorizontal size={24} />
          <p className="text-xl">Filter</p>
        </div>

        {/* sort */}
        <select
          className="outline-none py-2 px-4 border border-black rounded-lg md:flex-none flex-1 text-xl cursor-pointer"
          name="sort"
          id="sort"
        >
          <option value="featured">Featured</option>
          <option value="best-selling">Best Selling</option>
          <option value="price-low">Price - low to high</option>
          <option value="price-high">Price - high to low</option>
        </select>
      </div>
    </>
  );
};

export default ShopFilter;
