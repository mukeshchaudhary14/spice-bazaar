import { useState } from "react";

function CartSidebar({ cart, setCart }) {
  const [isOpen, setIsOpen] = useState(false);

  const removeFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  const getTotal = () => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        style={{
          position: "fixed",
          right: "20px",
          top: "20px",
          padding: "10px",
          background: "orange",
          border: "none",
          cursor: "pointer",
        }}
      >
        🛒 Cart ({cart.length})
      </button>

      {/* Sidebar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: isOpen ? 0 : "-350px",
          width: "300px",
          height: "100%",
          background: "#fff",
          boxShadow: "-2px 0 5px rgba(0,0,0,0.3)",
          padding: "20px",
          transition: "0.3s",
          overflowY: "auto",
          zIndex: 1000,
        }}
      >
        {/* Close Button */}
        <button onClick={() => setIsOpen(false)}>❌ Close</button>

        <h2>Your Cart</h2>

        {cart.length === 0 ? (
          <p>No items in cart</p>
        ) : (
          cart.map((item, index) => (
            <div
              key={index}
              style={{
                borderBottom: "1px solid #ddd",
                marginBottom: "10px",
                paddingBottom: "10px",
              }}
            >
              <h4>{item.name}</h4>
              <p>₹ {item.price}</p>
              <button onClick={() => removeFromCart(index)}>
                Remove
              </button>
            </div>
          ))
        )}

        <h3>Total: ₹ {getTotal()}</h3>

        <button
          style={{
            width: "100%",
            padding: "10px",
            background: "green",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Checkout
        </button>
      </div>
    </>
  );
}

export default CartSidebar;