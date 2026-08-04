import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContextProvider'
import dropdown_icon from '../Assets/Frontend_Assets/dropdown_icon.png'
import Items from '../Items/Items'
import './ShopCategories.css'


const ShopCategories = (props) => {
  let {all_product}=useContext(ShopContext)
  
  return (
    <div className='ShopCategories'>
      <div><img src={props.banner} alt="" /></div>
      <div className='shopcategory-indexSort'>
        <p>
          <span>Showing 1-12</span>out of 36 results
        </p>
        <div className="shopcategory-sort">
          Sort by <img src={dropdown_icon} alt="" />
        </div>
      </div>

      <div className='shop-categoryProducts'>
        {
          all_product.map((item,index)=>{
            if(props.category==item.category){
              return (
                      <Items
                        key={index}
                        id={item.id}
                        name={item.name}
                        image={item.image}
                        new_price={item.new_price}
                        old_price={item.old_price}
                      />
                    )
                  }
          })
        }

      </div>

    </div>
  )
}

export default ShopCategories