import React from 'react';
import { useSelector } from 'react-redux';

const Cart = () => {
  const totalItems = useSelector(state => state.cart.totalItems);

  return (
    <div className="cart">
      <div className="cart-icon">
        🛒
        <span className="cart-count">{totalItems}</span>
      </div>
    </div>
  );
};

export default Cart;
