import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../layouts/main-layout";
import { Booking } from "../pages/booking";
import { ConfirmBooking } from "../pages/confirm-booking";
import { Home } from "../pages/home";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "booking",
        element: <Booking />,
      },
      {
        path: "confirm-booking",
        element: <ConfirmBooking />,
      },
    ],
  },
]);
