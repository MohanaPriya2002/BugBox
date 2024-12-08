import React from "react";

const CartPage = ({ cart }) => {
  return (
    <div>
      {cart.map((item, index) => (
        <>
          <h1>{item.title}</h1>
          <h1>{item.description}</h1>
        </>
      ))}
    </div>
  );
};

export default CartPage;
