import { useState, useContext } from "react";
import { FaSearch, FaHeart, FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);

  return (
    <nav className="flex justify-between items-center p-4 bg-orange-600 text-white">
      <h1 className="text-xl font-bold">🌶️ SpiceBazaar</h1>

      <div className="hidden md:flex gap-6">
        <a>Home</a>
        <a>About</a>
        <a>Products</a>
        <a>Contact</a>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div>
          <FaSearch onClick={() => setOpen(!open)} />
          {open && (
            <input
              className="ml-2 px-2 text-black"
              placeholder="Search..."
            />
          )}
        </div>

        {/* Wishlist */}
        <div className="relative">
          <FaHeart />
          <span className="absolute -top-2 -right-2 text-xs bg-red-500 px-1 rounded">
            {wishlist.length}
          </span>
        </div>

        {/* Cart */}
        <div className="relative">
          <FaShoppingCart />
          <span className="absolute -top-2 -right-2 text-xs bg-green-500 px-1 rounded">
            {cart.length}
          </span>
        </div>
      </div>
    </nav>
  );
}