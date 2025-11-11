import { useContext, useReducer } from "react"
import { useParams } from "react-router"
import { ShopContext } from "../context"
import Header from "../Components/Header"

const countReducer = (state, action) => {
    switch (action.type) {
        case "INCREMENT":
            return state + 1
        case "DECREMENT":
            return state - 1
        case "SET_VALUE":
            return action.value
        default:
            throw new Error("Invalid Action Called")
    }
}

const ProductDetails = () => {
    const productId = Number(useParams().id)
    const { products, addToCart } = useContext(ShopContext)
    const product = products.find(p => p.id == productId)
    const [count, dispatchCount] = useReducer(countReducer, 0)

    const handleChange = (event) => {
        const value = Number(event.target.value)
        if (value < 100 && value >= 0)
            dispatchCount({type: "SET_VALUE", value})
    }

    const increamentCount = () => {
        if (count + 1 < 100)
            dispatchCount({type: "INCREMENT"})
    }

    const decrementCount = () => {
        if (count > 0)
            dispatchCount({type: "DECREMENT"})
    }

    const addToCartHandler = () => {
        if (count > 0) {
            addToCart(product, count)
            dispatchCount({type: "SET_VALUE", value: 0})
        }
    }

    if (!product)
        return <div>loading...</div>
    return (
        <>
            <Header />
            <div className="mt-40 flex px-80">
                <div>
                    <img src={product.image} alt={product.title} />
                </div>
                <div className="ml-20">
                    <h1 className="text-bold text-4xl mb-8">{product.title}</h1>
                    <p className="text-xl w-3/4">{product.description}</p>
                    <p className="mt-2 text-xl font-bold">Price: ${product.price}</p>

                    <hr className="my-8" />

                    <div className="flex justify-between gap-10">
                        <div className="w-50 flex gap-2">
                            <button className="px-4 border text-2xl text-bold" onClick={decrementCount} >-</button>
                            <input className="w-16 text-center border" type="number" value={count} onChange={handleChange} max={99} />
                            <button className="px-4 border text-2xl text-bold" onClick={increamentCount}>+</button>
                        </div>
                        <button className="w-full border border-blue-800 text-blue-800 text-lg hover:bg-blue-200" onClick={addToCartHandler} >Add To Cart</button>
                    </div>
                </div>

            </div>
        </>
    )
}

export default ProductDetails