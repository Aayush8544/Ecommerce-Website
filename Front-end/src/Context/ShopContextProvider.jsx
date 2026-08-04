import React, { createContext, useState } from 'react'
import all_product from "../Assets/Frontend_Assets/all_product"


export const ShopContext=createContext(null)

const ShopContextProvider = (props) => {
  const [cartItems,setCartItems]=useState([])

  const addToCart=(product)=>{
    setCartItems([...cartItems,product])
  }

  const data ={
    all_product,
    cartItems,
    addToCart
  }
  
  return (
    <ShopContext.Provider value={data}>
      {props.children}
    </ShopContext.Provider>
  )
}

export default ShopContextProvider