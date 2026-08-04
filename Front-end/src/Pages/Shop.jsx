import React from 'react'
import Hero from '../hero/Hero'
import Popular from './Popular'
import Offers from '../Offers/Offers'
import NewCollection from './NewCollection'
const Shop = () => {
  return (
    <div>
      <Hero/>
      <Popular/>
      <Offers />
      <NewCollection/>
    </div>
  )
}

export default Shop