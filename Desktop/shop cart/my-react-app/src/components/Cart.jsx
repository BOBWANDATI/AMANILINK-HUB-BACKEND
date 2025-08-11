import React, { useState } from 'react';

const products = [
  { id: 1, name: 'Apple', price: 1.5 },
  { id: 2, name: 'Banana', price: 1.0 },
  { id: 3, name: 'Orange', price: 1.2 },
  { id: 4, name: 'Mango', price: 2.0 },
  { id: 5, name: 'Pineapple', price: 3.0 },
  { id: 6, name: 'Watermelon', price: 4.5 },
  { id: 7, name: 'Grapes', price: 2.8 },
  { id: 8, name: 'Strawberry', price: 3.2 },
];

function Cart() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (indexToRemove) => {
    const newCart = cart.filter((_, index) => index !== indexToRemove);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  return (
    <div className="cart-container">
      <h2>Bob's Fruits Shopping Cart</h2>

      <div className="products">
        {products.map(product => (
          <div key={product.id} className="product">
            <p>{product.name} - ${product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <h3>Cart Items ({cart.length}):</h3>
      <ul>
        {cart.map((item, index) => (
          <li key={index}>
            {item.name} - ${item.price}
            <button onClick={() => removeFromCart(index)} style={{ marginLeft: '10px' }}>
              Remove
            </button>
          </li>
        ))}
      </ul>

      <h4>Total: ${total}</h4>
    </div>
  );
}

export default Cart;
