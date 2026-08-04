import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ShopCategories from './Pages/ShopCategories'
import Cart from './Pages/Cart';
import LoginSignup from './Pages/LoginSignup'
import Product from './Pages/Product'
import Layout from './Components/Layout';
import Shop from './Pages/Shop';
import banner_mens from './Assets/Frontend_Assets/banner_mens.png'
import banner_women from './Assets/Frontend_Assets/banner_women.png'
import banner_kids from './Assets/Frontend_Assets/banner_kids.png'
import Footer from './Components/Footer';



let router=createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[
             {
              path:"/",
              element:<Shop/>
            },
            {
              path:"/men",
              element:<ShopCategories banner={banner_mens} category='men'/>
            },
            {
                path:"/women",
                element:<ShopCategories banner={banner_women} category='women' />
            },
            {
                path:"/kids",
                element:<ShopCategories banner={banner_kids} category='kid'/>
            },
            {
              path: '/product/:productId',
              element: <Product />
            },
            {
              path: 'login',
              element: <LoginSignup/>
            },
            {
              path: 'cart',
              element: <Cart/>
            }
        ]
    }]
)


const App = () => {
  return (
    <>
    <RouterProvider router={router}/>
    <Footer/>
    </>
  )
}

export default App