import ProductCard from './ProductCard';  // Same folder, so just './ProductCard'
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {products.map((p) => (
        <div key={p._id} className="border p-2">
          <img
            src={`http://localhost:5000/${p.images[0]}`}
            alt=""
            className="h-32 w-full object-cover"
          />
          <h2>{p.name}</h2>
          <p>₹{p.price}</p>
        </div>
      ))}
    </div>
  );
}

