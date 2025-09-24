import { createBrowserRouter } from "react-router";
import App from "../App";
import Home from "../pages/Home";
import MainLayout from "../pages/MainLayout/MainLayout";
import Favorites from "../pages/Favorites";
import About from "../pages/About";
import PhoneDetails from "../pages/PhoneDetails";
import ErrorPage from "../pages/ErrorPage";
import Cart from "../pages/Cart";
import Hero from "../componets/Hero";




export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                // index: true,
                path: '/',
                element: <Home></Home>,
                hydrateFallbackElement: <p>Loading place wait....</p>,
                loader: () => fetch('../phones.json'),

            },
            {
                path: '/favorites',
                element: <Favorites></Favorites>
            },
            {
                path: '/about',
                element: <About></About>
            },
            {
                path: '/cart',
                element: <Cart></Cart>
            },
            {
                path: '/phoneDetails/:id',
                element: <PhoneDetails></PhoneDetails>,
                loader: () => fetch('../phones.json')
                    // .then(res => res.json)
            }

        ]
    }
])