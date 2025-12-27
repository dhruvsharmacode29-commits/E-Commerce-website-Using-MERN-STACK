import React from 'react'
import { Link } from 'react-router-dom'
import product_cart from '../assets/Product_Cart.svg'
import product_list from '../assets/Product_list_icon.svg'
const Sidebar = () => {
  return (
    <div className='sidebar bg-[#2c3e50] h-[100vh] w-[250px] flex flex-col items-start p-6 shadow-xl border-r-4 border-[#3498db]'>

      {/* Add Product */}
      <Link to={'/addproduct'} className='w-full'>
        <div className='addproduct flex items-center gap-4 text-[#f8f9fa] py-3 px-4 rounded-xl cursor-pointer hover:bg-[#3498db]/20 transition-all duration-300 hover:shadow-[0_0_12px_#3498db80]'>
          <img 
            src={product_cart} 
            alt="product-cart" 
            className='w-6 h-6 transition-transform duration-300 filter brightness-0 invert hover:scale-110'
          />
          <p className='font-semibold tracking-wide hover:text-[#3498db] transition-colors duration-300'>
            Add Product
          </p>
        </div>
      </Link>

      {/* Product List */}
      <Link to={'/listproduct'} className='w-full mt-3'>
        <div className='listproduct flex items-center gap-4 text-[#f8f9fa] py-3 px-4 rounded-xl cursor-pointer hover:bg-[#3498db]/20 transition-all duration-300 hover:shadow-[0_0_12px_#3498db80]'>
          <img 
            src={product_list} 
            alt="product-list" 
            className='w-6 h-6 transition-transform duration-300 filter brightness-0 invert hover:scale-110'
          />
          <p className='font-semibold tracking-wide hover:text-[#3498db] transition-colors duration-300'>
            Product List
          </p>
        </div>
      </Link>

      <Link to={'/users'} className='w-full mt-3'>
        <div className='listproduct flex items-center gap-4 text-[#f8f9fa] py-3 px-4 rounded-xl cursor-pointer hover:bg-[#3498db]/20 transition-all duration-300 hover:shadow-[0_0_12px_#3498db80]'>
          <img 
            src={product_list} 
            alt="product-list" 
            className='w-6 h-6 transition-transform duration-300 filter brightness-0 invert hover:scale-110'
          />
          <p className='font-semibold tracking-wide hover:text-[#3498db] transition-colors duration-300'>
            Users List
          </p>
        </div>
      </Link>
      <Link to={'/admin/orders'} className='w-full mt-3'>
        <div className='listproduct flex items-center gap-4 text-[#f8f9fa] py-3 px-4 rounded-xl cursor-pointer hover:bg-[#3498db]/20 transition-all duration-300 hover:shadow-[0_0_12px_#3498db80]'>
          
          <p className='font-semibold tracking-wide hover:text-[#3498db] transition-colors duration-300'>
            Orders List
          </p>
        </div>
      </Link>
      <Link to={'/contact/messages'} className='w-full mt-3'>
        <div className='listproduct flex items-center gap-4 text-[#f8f9fa] py-3 px-4 rounded-xl cursor-pointer hover:bg-[#3498db]/20 transition-all duration-300 hover:shadow-[0_0_12px_#3498db80]'>
          
          <p className='font-semibold tracking-wide hover:text-[#3498db] transition-colors duration-300'>
            Contact Messages
          </p>
        </div>
      </Link>

    {/* <Link to={'/admin/orders'}>
        <div className="menu-item cursor-pointer hover:text-[#3498db] transition-all duration-300">
            ADMIN
        </div>
    </Link> */}

      {/* Accent bottom line for style */}
      <div className='mt-auto w-full border-t border-[#7f8c8d] pt-4 text-sm text-[#7f8c8d]'>
        <p className='text-center'>
          <span className='text-[#f39c12] font-semibold'>Urban Aura</span> Admin
        </p>
      </div>
    </div>
  )
}

export default Sidebar
