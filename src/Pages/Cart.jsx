import { useContext } from "react"
import { ShopContext } from "../context"
import Header from "../Components/Header"

const Cart = () => {
    const { cart } = useContext(ShopContext)

    if (cart.length === 0)
        return <div className="flex w-2/3 bg-blue-200 my-4 mx-auto p-4">
            <p className="text-xl">No Items to Display Here</p>
        </div>



    return (
        <>
            <Header />
            <div className="flex flex-col w-2/3 mx-auto my-4 gap-y-2">
                {
                    cart.map(item => (
                        <div key={"cart_" + item.product.id} className="border w-full p-3">
                            <div className="w-full flex justify-start">
                                <div className="mr-8">
                                    <img src={item.product.image} width={120} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold">{item.product.title}</h2>
                                    <p className="mt-8 text-2xl">
                                        ${item.product.price} x {item.count} = <strong>${item.product.price * item.count}</strong>
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))
                }
                <div className="px-4 text-3xl font-bold text-right">Total : ${cart.reduce((acc, item) => (acc + item.product.price * item.count), 0)}</div>
            </div>
        </>
    )
}

export default Cart