import { createBrowserRouter } from "react-router-dom";
import { HomePage } from "../pages/HomePage";
import { ConfirmationPage } from "../pages/ConfirmationPage";
import { CartPage } from "../pages/CartPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/cart",
    element: <CartPage />,
  },
  {
    path: "/confirmation",
    element: <ConfirmationPage />,
  },
]);