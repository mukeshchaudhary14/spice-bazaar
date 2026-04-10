import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { FaHeart } from "react-icons/fa";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const { toggleWishlist } = useContext(WishlistContext);

  return (
    <div className="border p-3 rounded shadow hover:shadow-lg">
      <div className="h-32 bg-gray-200"></div>

      <h2 className="mt-2 font-semibold">{product.name}</h2>
      <p>₹{product.price}</p>

      <div className="flex justify-between items-center mt-2">
        <button
          onClick={() => addToCart(product)}
          className="bg-orange-600 text-white px-2 py-1 rounded"
        >
          Add
        </button>

        <FaHeart
          onClick={() => toggleWishlist(product)}
          className="cursor-pointer"
        />
      </div>
    </div>
  );
}