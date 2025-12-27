import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Sidebar from '../Components/Sidebar'
import AddProduct from '../Components/AddProduct'
import ListProduct from '../Components/ListProduct'
import Users from '../Components/Users'
import AdminOrders from '../Components/AdminOrders'
import ContactMessages from '../Components/ContactMessages'

const Admin = () => {
  return (
    <div className='flex bg-gray-100 admin'>
      <Sidebar/>
      <Routes>
        <Route path='/addproduct' element={<AddProduct/>} />
        <Route path='/listproduct' element={<ListProduct/>} />
        <Route path='/users' element={<Users/>} />
        <Route path='/admin/orders' element={<AdminOrders/>}/>
        <Route path='/contact/messages' element={<ContactMessages/>}/>
      </Routes>
    </div>
  )
}

export default Admin
