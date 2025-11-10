import "./App.css"
import { useState, useEffect } from "react"
import { Outlet } from "react-router"
import Header from "./Components/Header.jsx"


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
        <>
            <Header cartCount={cart.length} />
            <Outlet context={{cart, products, addToCart}} />
        </>
    )
}

export default App