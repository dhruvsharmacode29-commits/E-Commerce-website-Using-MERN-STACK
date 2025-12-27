import React, { useState } from 'react'
import upload_area from '../assets/upload_area.svg'
const AddProduct = () => {


const [image,setImage] = useState(false);
    const [productDetails,setProductDetails] = useState({
        name:"",
        category:"mens",
        description:"",
        old_price:"",
        new_price:"",
        image:""
    })

    const imageHandler = (e)=>{
        setImage(e.target.files[0]);
    }

    const handleChange = (e)=>{
        setProductDetails({...productDetails,[e.target.name]:e.target.value})
    }

    const add_Product = async()=>{
console.log(productDetails);
let responseData;

let product = productDetails;
let formData = new FormData();
formData.append('product',image);

await fetch ('http://localhost:4030/upload',{
    method:"POST",
    headers:{
        Accept:"application/json",
    },
    body:formData,
})
.then((resp)=>resp.json()).then((data)=>{responseData = data})

if(responseData.success){
    product.image = responseData.image_url;
    console.log(product);

    await fetch('http://localhost:4030/addproduct',{
        method:"POST",
        headers:{
            Accept:"application/json",
            "Content-Type":"application/json",
        },
        body:JSON.stringify(product),
    })
    .then((resp)=>resp.json()).then((data)=>{
        data.success ? alert("Product Added To Database") : alert("Error");
    })
}
    }

  return (
     <div className='flex justify-center items-center min-h-[90vh] w-full bg-[#f8f9fa]'>
      <div 
        className='bg-white shadow-2xl rounded-2xl p-10 w-[450px] border-t-4 border-[#3498db]'
      >
        <h2 className='text-2xl font-bold text-[#2c3e50] mb-6 text-center tracking-wide'>
          Add New Product
        </h2>

        {/* Product Name */}
        <div className='mb-4'>
          <label className='block text-[#7f8c8d] text-sm font-semibold mb-2'>Product Name</label>
          <input 
            type="text" 
            name="name"
            value={productDetails.name}
            onChange={handleChange}
            required
            placeholder="Enter product name"
            className='w-full px-4 py-2 border rounded-lg border-[#7f8c8d]/30 focus:outline-none focus:border-[#3498db] focus:ring-1 focus:ring-[#3498db]'
          />
        </div>

        {/* description */}
          <div className='mb-4'>
          <label className='block text-[#7f8c8d] text-sm font-semibold mb-2'>Product Description</label>
          <textarea 
            type="text" 
            name="description"
            value={productDetails.description}
            onChange={handleChange}
            required
            placeholder="Enter product Description"
            className='w-full px-4 py-2 border rounded-lg border-[#7f8c8d]/30 focus:outline-none focus:border-[#3498db] focus:ring-1 focus:ring-[#3498db]'
          />
        </div>

<div className='flex items-center gap-[20px] w-full'>
        {/* Old Price */}
        <div className='mb-4'>
          <label className='block text-[#7f8c8d] text-sm font-semibold mb-2'>Old Price (₹)</label>
          <input 
            type="text" 
            name="old_price"
            value={productDetails.old_price}
            onChange={handleChange}
            required
            placeholder="Enter old price"
            className='w-full px-4 py-2 border rounded-lg border-[#7f8c8d]/30 focus:outline-none focus:border-[#3498db] focus:ring-1 focus:ring-[#3498db]'
          />
        </div>

        {/* New Price */}
        <div className='mb-4'>
          <label className='block text-[#7f8c8d] text-sm font-semibold mb-2'>New Price (₹)</label>
          <input 
            type="text" 
            name="new_price"
            value={productDetails.new_price}
            onChange={handleChange}
            required
            placeholder="Enter new price"
            className='w-full px-4 py-2 border rounded-lg border-[#7f8c8d]/30 focus:outline-none focus:border-[#3498db] focus:ring-1 focus:ring-[#3498db]'
          />
        </div>
</div>

        {/* Category */}
        <div className='mb-6'>
          <label className='block text-[#7f8c8d] text-sm font-semibold mb-2'>Category</label>
          <select 
            name="category" 
            value={productDetails.category}
            onChange={handleChange}
            className='w-full px-4 py-2 border rounded-lg border-[#7f8c8d]/30 focus:outline-none focus:border-[#3498db] focus:ring-1 focus:ring-[#3498db]'
          >
            <option value="mens">Mens</option>
            <option value="womens">Womens</option>
          </select>
        </div>

        {/* IMAGE */}
        <div className="image mb-6 w-[120px]">
                      <label className='block text-[#7f8c8d] text-sm font-semibold mb-2'>Product Image</label>

            <label htmlFor="file-input">
                <img  src={image ? URL.createObjectURL(image) : upload_area} alt="upload-area" className='h-[120px] w-[120px]' />
            </label>
            <input onChange={imageHandler} type="file" name='image' id='file-input' className='w-[120px]' hidden />
        </div>

        {/* Submit Button */}
        <button 
         onClick={()=>{add_Product()}}
          className='w-full bg-[#3498db] hover:bg-[#2ecc71] text-white font-semibold py-2 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg'
        >
          Add Product
        </button>
      </div>
    </div>
  )
}

export default AddProduct
