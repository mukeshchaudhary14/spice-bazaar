import Navbar from './components/Navbar';  // Changed from './assets/Navbar'
import Products from './components/Products';  // Changed from './assets/Products'
import Banner from './components/Banner';  // Changed from './assets/Banner'
import CartSidebar from './components/CartSidebar';
import WishlistSidebar from './components/WishlistSidebar';
import { CartProvider } from './context/CartContext';  // This should be correct
import { WishlistProvider } from './context/WishlistContext';


toast.success("Added to cart 🌶️");

<Toaster />
function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Navbar />
        <Banner />
        <Products />
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;