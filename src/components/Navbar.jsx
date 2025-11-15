import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useCart();

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-yellow-500 text-black shadow-md">
      <div className="flex items-center gap-2">
        <Link to="/" className="font-bold text-xl">
          FoodieZone
        </Link>
      </div>

      <ul className="hidden md:flex gap-6 font-medium">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/restaurants">Restaurants</Link></li>
        <li><Link to="/menu">Menu</Link></li>
        <li>
          <Link to="/cart" className="relative flex items-center gap-1">
            <ShoppingCart size={20} />
            Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 text-xs bg-red-500 text-white px-1 rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
        </li>
        <li><Link to="/login">Login</Link></li>
      </ul>

      <div className="flex items-center gap-3">
        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Navbar;
