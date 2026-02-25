import { Link } from "react-router-dom"
import { FaShoppingCart } from "react-icons/fa"
import { useCart } from "../hooks/useCart"

export default function Navbar(){
  const { count } = useCart()

  return(
    <nav className="sticky top-0 bg-white shadow z-50">
      <div className="flex justify-between items-center p-4 max-w-7xl mx-auto">
        <Link to="/" className="font-bold text-2xl">NigerianBites</Link>

        <div className="flex gap-6 items-center">
          <Link to="/meals" className="hover:text-accent transition">Meals</Link>
          <Link to="/cart" className="relative">
            <FaShoppingCart size={22}/>
            {count>0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}