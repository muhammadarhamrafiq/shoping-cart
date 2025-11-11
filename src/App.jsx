import "./App.css"
import { useState, useEffect} from "react"
import { ShopContext } from "./context"
import { createBrowserRouter, RouterProvider } from "react-router"
import routes from "./routes"

const router = createBrowserRouter(routes)

const App = () => {
    const [cart, setCart] = useState([])
    const [products, setProducts] = useState([])


    useEffect(()=>{
        fetch("https://fakestoreapi.com/products").then(res => res.json()).then(data => {
            setProducts(data)
        })
    }, [])

    const addToCart = (product, count) => {
        setCart(cart => [...cart, {product, count}])
    }

    return (
        <ShopContext value={{products, cart, addToCart}}>
            <RouterProvider router={router} />
        </ShopContext>
    )
}

export default App