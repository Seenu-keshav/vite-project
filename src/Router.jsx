import { createBrowserRouter } from "react-router";
import Layout from "./pages/Layout";
import NotFound from "./pages/NotFound";
import LandingPage from "./pages/LandingPage";
import ContactUs from "./pages/ContactUs";
import About from "./pages/About";
import Services from "./pages/Services";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import LernUseEffect from "./pages/LernUseEffect";
import ProductDetails from "./components/ProductDetails";
import OrderSummary from "./components/OrderSummary";
import Payments from "./pages/Payments";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children : [
      {
        path: "",
        index: true,
        element:<LandingPage />
      },
      {
        path: "contact",
        element : <ContactUs />
      },
      {
        path : "about",
        element : <About />
      },
      {
        path : "services",
        element : <Services />
      },
      {
        path : "login",
        element : <Login />
      },
      {
        path : "register",
        element : <Register />
      },
      {
        path : "cart",
        element : <Cart />
      },
      {
        path : "useEffect",
        element : <LernUseEffect />
      },
      {
        path : "product/:id?",
        element : <ProductDetails />
      },
       {
        path : "orderSummary",
        element : <OrderSummary />
      },
      {
        path : "Payments",
        element : <Payments />
      },
      {
        path: "*",
        element:<NotFound />
      }
    ]
  },
 
]);

export default router;










