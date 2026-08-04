import React from 'react'
import hero_image from '../Assets/Frontend_Assets/hero_image.png'
import "./Offers.css"

const Offers = () => {
  return (
    <div className='offers'>
        <div className='offers-text'>
            <h1>Exclusive Offers For You</h1>
            <p>ONLY ON BEST SELLERS PRODUCTS</p>
            <button>Check now</button>
        </div>
        <div className='offers-image'>
            <img src={hero_image} alt="" />
        </div>
    </div>
  )
}

export default Offers