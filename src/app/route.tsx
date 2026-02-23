import { createBrowserRouter } from "react-router-dom";
import { HomePage } from "../pages/HomePage";
import { ConfirmationPage } from "../pages/ConfirmationPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/confirmation",
    element: <ConfirmationPage />,
  },
]);