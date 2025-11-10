import App from "./App"
import Home from "./Pages/Home"
import Shop from "./Pages/Shop"
import Cart from "./Pages/Cart"
import ProductDetails from "./Pages/ProductDetails"

const routes = [
    {
        path: "",
        element: <App />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "shop",
                element: <Shop />
            },
            {
                path: "cart",
                element: <Cart />
            },
            {
                path: "product/:id",
                element: <ProductDetails />
            }
        ]
    }
]

export default routes