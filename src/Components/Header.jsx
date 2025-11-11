import { useContext } from "react";
import { NavLink } from "react-router"
import { ShopContext } from "../context";


const Header = () => {
    const cartCount = useContext(ShopContext).cart.length

    return (
        <header className="bg-blue-400 px-8 py-4">
            <nav>
                <ul className="flex gap-4">
                    <li><NavLink className="text-white font-bold text-lg" to="/" >Home</NavLink></li>
                    <li><NavLink className="text-white font-bold text-lg" to="/shop" >Shop</NavLink></li>
                    <li>
                        <NavLink className="text-white font-bold text-lg" to="/cart" >Cart</NavLink>
                        {cartCount > 0 && <span className="text-white bg-red-800 px-1.5 rounded-full">{cartCount}</span>}
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Header;