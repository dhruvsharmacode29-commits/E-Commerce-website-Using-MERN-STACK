import React, { useEffect, useState } from 'react'

const Users = () => {

    const [users,set_Users] = useState([]);

    useEffect(()=>{
        fetch('http://localhost:4030/allusers')
        .then((resp)=>resp.json())
        .then((data)=>set_Users(data))
    },[])

  return (
   




    <div className="min-h-screen w-full bg-[#f8f9fa] py-10 px-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-[#2c3e50] tracking-wide">
          👥 Registered Users
        </h1>
        <div className="h-1 w-32 bg-[#3498db] mt-3 sm:mt-0 rounded-full"></div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto shadow-xl rounded-2xl bg-white border border-[#dcdde1]">
        <table className="w-full text-center border-collapse">
          <thead className="bg-[#2c3e50] text-white uppercase tracking-wider">
            <tr>
              <th className="p-4 text-sm sm:text-base">Name</th>
              <th className="p-4 text-sm sm:text-base">Email</th>
              <th className="p-4 text-sm sm:text-base">Joined</th>
            </tr>
          </thead>

          <tbody>
            {users.length > 0 ? (
              users.map((user, i) => (
                <tr
                  key={i}
                  className="border-b border-[#ecf0f1] hover:bg-[#f0f4f7] transition duration-300"
                >
                  <td className="p-4 font-semibold text-[#2c3e50]">
                    {user.username}
                  </td>
                  <td className="p-4 text-[#7f8c8d]">{user.email}</td>
                  <td className="p-4 text-[#3498db]">
                    {new Date(user.date).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="p-6 text-[#7f8c8d] italic">
                  No registered users yet 👀
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Decorative Accent Section */}
      <div className="mt-10 flex justify-center gap-4">
        <div className="h-2 w-10 bg-[#e74c3c] rounded-full"></div>
        <div className="h-2 w-10 bg-[#2ecc71] rounded-full"></div>
        <div className="h-2 w-10 bg-[#f39c12] rounded-full"></div>
      </div>
    </div>
  )
}

export default Users
