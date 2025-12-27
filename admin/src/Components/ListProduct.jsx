import React, { useEffect, useState } from 'react'
import cross_icon from '../assets/cross_icon.png'
const ListProduct = () => {

const [all_Products, setAll_products] = useState([]);

const fetchInfo = async()=>{
    await fetch('http://localhost:4030/allproducts')
    .then((resp)=>resp.json())
    .then((data)=>{setAll_products(data)})
}

useEffect(()=>{
    fetchInfo();
},[])


const remove_product = async(id)=>{
    await fetch('http://localhost:4030/removeproduct',{
        method:"POST",
        headers:{
            Accept:"application/json",
            "Content-Type":"application/json",
        },
        body:JSON.stringify({id})
    })
    alert("Removed");
   await fetchInfo();
}

  return (
    <div className='listproduct bg-[#f8f9fa] min-h-screen px-8 py-10 w-full'>
      
      <h1 className='text-3xl font-bold text-[#2c3e50] mb-8 border-b-4 border-[#3498db] inline-block pb-2'>
        All Products List
      </h1>

      <div className="overflow-hidden bg-white shadow-lg box rounded-2xl">
        
        {/* Heading */}
        <div className="heading grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_0.5fr] bg-[#2c3e50] text-white font-semibold py-3 px-4 text-center uppercase tracking-wide text-sm">
          <p>Product</p>
          <p>Name</p>
          <p>Old Price</p>
          <p>New Price</p>
          <p>Category</p>
          <p>Remove</p>
        </div>

        {/* All Products */}
        <div className="allproducts max-h-[500px] overflow-y-auto scroll-smooth">
          {all_Products.map((product, index) => {
            return (
              <div
                key={index}
                className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_0.5fr] items-center text-center py-4 px-4 border-b border-[#f0f0f0] hover:bg-[#3498db]/10 transition-all duration-200"
              >
                <img
                  src={product.image}
                  alt={product.id}
                  className="object-cover w-20 h-20 mx-auto rounded-lg shadow-sm"
                />
                <p className="font-medium text-[#2c3e50]">{product.name}</p>
                <p className="text-[#7f8c8d] line-through">₹{product.old_price}</p>
                <p className="text-[#2ecc71] font-semibold">₹{product.new_price}</p>
                <p className="text-[#f39c12] font-medium">{product.category}</p>
                <img
                  onClick={() => { remove_product(product.id) }}
                  src={cross_icon}
                  alt="cross-icon"
                  className="w-6 h-6 mx-auto cursor-pointer hover:scale-110 hover:drop-shadow-[0_0_8px_#e74c3c] transition-all duration-200"
                />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ListProduct  