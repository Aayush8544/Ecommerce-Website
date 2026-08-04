import React from 'react'
import hero_image from '../Assets/Frontend_Assets/hero_image.png'
import arrow from '../Assets/Frontend_Assets/arrow.png'
import './hero.css'

const Hero = () => {
  return (
    <div className='hero'>
        <div className='hero-text'>
            <h2>NEW ARRIVALS ONLY</h2>
            <h1>new collections for everyone</h1>
            <button>Latest Collection <img src={arrow} alt=""/></button>
        </div>
        <div className='hero-image'><img src={hero_image} alt="" /></div>

    </div>
  )
}

export default Hero