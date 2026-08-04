import React from 'react'
import new_collections from "../Assets/Frontend_Assets/new_collections"
import Items from '../Items/Items'
import "./NewCollection.css"

const NewCollection = () => {
  return (
    <div className='new-col'>
        <h1>NEW COLLECTION</h1>
        <hr />

        <div className="new-item">
            {
                new_collections.map((item,index)=>{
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
                })
            }
        </div>
    </div>
  )
}

export default NewCollection