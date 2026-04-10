import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartSidebar({ open }) {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div className={`fixed right-0 top-0 w-64 h-full bg-white shadow ${open ? "block" : "hidden"}`}>
      <h2 className="p-4 font-bold">Cart</h2>

      {cart.map((item, i) => (
        <div key={i} className="p-2 flex justify-between">
          <span>{item.name}</span>
          <button onClick={() => removeFromCart(i)}>X</button>
        </div>
      ))}
    </div>
  );
}s