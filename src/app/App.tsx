import { RouterProvider } from "react-router-dom";
import { router } from "./route";
import { CartProvider } from "../context/CartContext";

export function App() {
    return (
        <CartProvider>
            <RouterProvider router={router} />
        </CartProvider>
    );
}