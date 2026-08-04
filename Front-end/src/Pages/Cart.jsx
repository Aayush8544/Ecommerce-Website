import React from 'react'
import { useContext } from 'react'
import { ShopContext } from '../Context/ShopContextProvider'
import "./Cart.css"

const Cart = () => {
  const{cartItems}=useContext(ShopContext)
  
  const total=cartItems.reduce((sum,item)=>{
    return sum+item.new_price},0)

  return (
    <div>
      <h1>Your Cart</h1>
      {
        cartItems.length===0?(<p>Cart Is Empty</p>):(
          cartItems.map((item,index)=>(
            <div key={index}>
              <img src={item.image} alt="" />
              <p>{item.name}</p>
              <p>₹{item.new_price}</p>
            </div>
          ))
        )
      }
      {
        cartItems.length>0 && (
          <>
            <h2>Total: ₹{total}</h2>
            <button>Buy Now</button>
          </>
        )
      }
    </div>
  )
}

export default Cart