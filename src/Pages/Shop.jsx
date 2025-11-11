import { Link } from "react-router"
import { ShopContext } from "../context"
import { useContext } from "react"
import Header from "../Components/Header"

const Shop = () => {
    const { products } = useContext(ShopContext)

    if (products.length == 0)
        return <p>Loading products ...</p>

    return (
        <>
            <Header />
            <section className="grid grid-cols-4 px-32 py-16 gap-x-8 gap-y-20">
                {
                    products.map((product) => (
                        <article key={`shop_${product.id}`} className="px-12">
                            <div className="h-40 text-center">
                                <img className="h-full w-full object-contain  m-auto" src={product.image} alt={product.title} />
                            </div>
                            <hr className="my-4" />
                            <div className="h-50 flex flex-col justify-between">
                                <div>
                                    <h1 className="font-bold">{product.title.length < 80 ? product.title : product.title.slice(0, 30) + "..."}</h1>
                                    <p>{product.description.length < 100 ? product.description : product.description.slice(0, 100) + "..."}</p>
                                </div>
                                <div className="flex justify-between items-center">
                                    <p className="font-semibold text-blue-800 text-lg">${product.price}</p>
                                    <Link to={`/product/${product.id}`} className="bg-blue-800 px-4 py-2 text-white hover:bg-blue-500">View Product</Link>
                                </div>
                            </div>
                        </article>
                    ))
                }
            </section>
        </>
    )
}

export default Shop