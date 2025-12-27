// import React, { useEffect, useState } from 'react'
// import { Package, User, Mail, Calendar, DollarSign, TrendingUp, ShoppingBag, Clock, CheckCircle, Truck } from 'lucide-react'

// const AdminOrders = () => {
//     const [orders, setOrders] = useState([]);
//     const [stats, setStats] = useState({});
//     const [loading, setLoading] = useState(true);
//     const [filterStatus, setFilterStatus] = useState('All');

//     useEffect(() => {
//         fetchOrders();
//         fetchStats();
//     }, []);

//     const fetchOrders = async () => {
//         try {
//             const response = await fetch('http://localhost:4030/allorders');
//             const data = await response.json();
//             setOrders(data);
//             setLoading(false);
//         } catch (error) {
//             console.log(error);
//             setLoading(false);
//         }
//     }

//     const fetchStats = async () => {
//         try {
//             const response = await fetch('http://localhost:4030/orderstats');
//             const data = await response.json();
//             setStats(data);
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     const handleStatusChange = async (orderId, newStatus) => {
//         try {
//             const response = await fetch('http://localhost:4030/updateorderstatus', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     orderId: orderId,
//                     status: newStatus
//                 })
//             });
//             const data = await response.json();
//             if(data.success){
//                 fetchOrders();
//                 fetchStats();
//             }
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     const filteredOrders = filterStatus === 'All' 
//         ? orders 
//         : orders.filter(order => order.status === filterStatus);

//     if(loading){
//         return (
//             <div className="flex items-center justify-center min-h-screen">
//                 <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#3498db]"></div>
//             </div>
//         )
//     }

//     return (
//         <div className="bg-[#f8f9fa] min-h-screen py-16 px-6 md:px-12 lg:px-20 w-full">
//             {/* Header */}
//             <div className="mb-8">
//                 <h1 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-2">
//                     Admin Dashboard
//                 </h1>
//                 <p className="text-[#7f8c8d]">Manage all customer orders</p>
//             </div>

//             {/* Statistics Cards */}
//             <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-5">
//                 {/* Total Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <ShoppingBag className="text-[#3498db]" size={32} />
//                         <span className="bg-blue-100 text-[#3498db] px-3 py-1 rounded-full text-xs font-semibold">
//                             Total
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.totalOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Total Orders</p>
//                 </div>

//                 {/* Pending Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <Clock className="text-[#f39c12]" size={32} />
//                         <span className="bg-orange-100 text-[#f39c12] px-3 py-1 rounded-full text-xs font-semibold">
//                             Pending
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.pendingOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Pending Orders</p>
//                 </div>

//                 {/* Confirmed Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <CheckCircle className="text-[#2ecc71]" size={32} />
//                         <span className="bg-green-100 text-[#2ecc71] px-3 py-1 rounded-full text-xs font-semibold">
//                             Confirmed
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.confirmedOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Confirmed Orders</p>
//                 </div>

//                 {/* Delivered Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <Truck className="text-[#9b59b6]" size={32} />
//                         <span className="bg-purple-100 text-[#9b59b6] px-3 py-1 rounded-full text-xs font-semibold">
//                             Delivered
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.deliveredOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Delivered Orders</p>
//                 </div>

//                 {/* Total Revenue */}
//                 <div className="bg-gradient-to-br from-[#3498db] to-[#2ecc71] rounded-xl shadow-lg p-6 hover:shadow-xl transition-all text-white">
//                     <div className="flex items-center justify-between mb-4">
//                         <TrendingUp size={32} />
//                         <DollarSign size={24} />
//                     </div>
//                     <h3 className="mb-1 text-3xl font-bold">
//                         ₹{stats.totalRevenue || 0}
//                     </h3>
//                     <p className="text-sm text-white/80">Total Revenue</p>
//                 </div>
//             </div>

//             {/* Filter Buttons */}
//             <div className="flex flex-wrap gap-3 p-4 mb-6 bg-white shadow-lg rounded-xl">
//                 {['All', 'Pending', 'Confirmed', 'Delivered'].map((status) => (
//                     <button
//                         key={status}
//                         onClick={() => setFilterStatus(status)}
//                         className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
//                             filterStatus === status
//                                 ? 'bg-[#3498db] text-white shadow-lg'
//                                 : 'bg-gray-100 text-[#7f8c8d] hover:bg-gray-200'
//                         }`}
//                     >
//                         {status}
//                     </button>
//                 ))}
//             </div>

//             {/* Orders List */}
//             {filteredOrders.length === 0 ? (
//                 <div className="p-20 text-center bg-white shadow-lg rounded-xl">
//                     <Package size={64} className="mx-auto mb-4 text-gray-400" />
//                     <h2 className="mb-2 text-2xl font-semibold text-gray-600">No Orders Found</h2>
//                     <p className="text-gray-500">Orders will appear here once customers place them</p>
//                 </div>
//             ) : (
//                 <div className="space-y-6">
//                     {filteredOrders.map((order, index) => (
//                         <div key={index} className="overflow-hidden transition-all duration-300 bg-white shadow-lg rounded-xl hover:shadow-2xl">
//                             {/* Order Header */}
//                             <div className="bg-gradient-to-r from-[#2c3e50] to-[#3498db] text-white p-6">
//                                 <div className="flex flex-wrap items-start justify-between gap-4">
//                                     {/* User Details */}
//                                     <div>
//                                         <div className="flex items-center gap-2 mb-2">
//                                             <User size={18} />
//                                             <span className="text-lg font-semibold">
//                                                 {order.userDetails.username}
//                                             </span>
//                                         </div>
//                                         <div className="flex items-center gap-2 text-sm text-white/80">
//                                             <Mail size={16} />
//                                             <span>{order.userDetails.email}</span>
//                                         </div>
//                                         <div className="flex items-center gap-2 mt-1 text-sm text-white/80">
//                                             <Calendar size={16} />
//                                             <span>
//                                                 {new Date(order.date).toLocaleDateString('en-IN', {
//                                                     day: 'numeric',
//                                                     month: 'long',
//                                                     year: 'numeric',
//                                                     hour: '2-digit',
//                                                     minute: '2-digit'
//                                                 })}
//                                             </span>
//                                         </div>
//                                     </div>

//                                     {/* Order ID & Amount */}
//                                     <div className="text-right">
//                                         <p className="mb-1 text-sm text-white/80">Order ID</p>
//                                         <p className="px-3 py-1 mb-2 font-mono text-sm rounded bg-white/20">
//                                             {order._id?.slice(-8).toUpperCase()}
//                                         </p>
//                                         <p className="text-3xl font-bold">₹{order.totalAmount}</p>
//                                     </div>

//                                     {/* Status Dropdown */}
//                                     <div>
//                                         <p className="mb-2 text-sm text-white/80">Update Status</p>
//                                         <select
//                                             value={order.status}
//                                             onChange={(e) => handleStatusChange(order._id, e.target.value)}
//                                             className="px-4 py-2 rounded-lg text-[#2c3e50] font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
//                                         >
//                                             <option value="Pending">Pending</option>
//                                             <option value="Confirmed">Confirmed</option>
//                                             <option value="Shipped">Shipped</option>
//                                             <option value="Delivered">Delivered</option>
//                                             <option value="Cancelled">Cancelled</option>
//                                         </select>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Order Items */}
//                             <div className="p-6">
//                                 <h3 className="text-lg font-semibold text-[#2c3e50] mb-4 flex items-center gap-2">
//                                     <Package size={20} />
//                                     Order Items ({order.items.length})
//                                 </h3>
//                                 <div className="space-y-4">
//                                     {order.items.map((item, idx) => (
//                                         <div key={idx} className="flex items-center gap-4 p-4 transition-all rounded-lg bg-gray-50 hover:bg-gray-100">
//                                             <img 
//                                                 src={item.image} 
//                                                 alt={item.name} 
//                                                 className="object-cover w-20 h-20 rounded-lg shadow-md"
//                                             />
//                                             <div className="flex-1">
//                                                 <h4 className="font-semibold text-[#2c3e50] mb-1">{item.name}</h4>
//                                                 <p className="text-sm text-gray-600">Product ID: {item.productId}</p>
//                                                 <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
//                                             </div>
//                                             <div className="text-right">
//                                                 <p className="text-lg font-bold text-[#3498db]">₹{item.price}</p>
//                                                 <p className="text-sm text-gray-500">₹{item.price * item.quantity} total</p>
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             )}
//         </div>
//     )
// }

// export default AdminOrders





// import React, { useEffect, useState } from 'react'
// import { Package, User, Mail, Calendar, DollarSign, TrendingUp, ShoppingBag, Clock, CheckCircle, Truck, ChevronDown, ChevronUp } from 'lucide-react'

// const AdminOrders = () => {
//     const [orders, setOrders] = useState([]);
//     const [stats, setStats] = useState({});
//     const [loading, setLoading] = useState(true);
//     const [filterStatus, setFilterStatus] = useState('All');
//     const [expandedUsers, setExpandedUsers] = useState({});

//     useEffect(() => {
//         fetchOrders();
//         fetchStats();
//     }, []);

//     const fetchOrders = async () => {
//         try {
//             const response = await fetch('http://localhost:4030/allorders');
//             const data = await response.json();
//             setOrders(data);
//             setLoading(false);
//         } catch (error) {
//             console.log(error);
//             setLoading(false);
//         }
//     }

//     const fetchStats = async () => {
//         try {
//             const response = await fetch('http://localhost:4030/orderstats');
//             const data = await response.json();
//             setStats(data);
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     const handleStatusChange = async (orderId, newStatus) => {
//         try {
//             const response = await fetch('http://localhost:4030/updateorderstatus', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     orderId: orderId,
//                     status: newStatus
//                 })
//             });
//             const data = await response.json();
//             if(data.success){
//                 fetchOrders();
//                 fetchStats();
//             }
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     // User ke saare orders ko group karein
//     const groupOrdersByUser = (orders) => {
//         const grouped = {};
//         orders.forEach(order => {
//             const userId = order.userDetails._id || order.userDetails.email;
//             if (!grouped[userId]) {
//                 grouped[userId] = {
//                     userDetails: order.userDetails,
//                     orders: []
//                 };
//             }
//             grouped[userId].orders.push(order);
//         });
//         return Object.values(grouped);
//     }

//     const toggleUserExpansion = (userId) => {
//         setExpandedUsers(prev => ({
//             ...prev,
//             [userId]: !prev[userId]
//         }));
//     }

//     const filteredOrders = filterStatus === 'All' 
//         ? orders 
//         : orders.filter(order => order.status === filterStatus);

//     const groupedUsers = groupOrdersByUser(filteredOrders);

//     if(loading){
//         return (
//             <div className="flex items-center justify-center min-h-screen">
//                 <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#3498db]"></div>
//             </div>
//         )
//     }

//     return (
//         <div className="bg-[#f8f9fa] min-h-screen py-16 px-6 md:px-12 lg:px-20 w-full">
//             {/* Header */}
//             <div className="mb-8">
//                 <h1 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-2">
//                     Admin Dashboard
//                 </h1>
//                 <p className="text-[#7f8c8d]">Manage all customer orders</p>
//             </div>

//             {/* Statistics Cards */}
//             <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-5">
//                 {/* Total Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <ShoppingBag className="text-[#3498db]" size={32} />
//                         <span className="bg-blue-100 text-[#3498db] px-3 py-1 rounded-full text-xs font-semibold">
//                             Total
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.totalOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Total Orders</p>
//                 </div>

//                 {/* Pending Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <Clock className="text-[#f39c12]" size={32} />
//                         <span className="bg-orange-100 text-[#f39c12] px-3 py-1 rounded-full text-xs font-semibold">
//                             Pending
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.pendingOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Pending Orders</p>
//                 </div>

//                 {/* Confirmed Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <CheckCircle className="text-[#2ecc71]" size={32} />
//                         <span className="bg-green-100 text-[#2ecc71] px-3 py-1 rounded-full text-xs font-semibold">
//                             Confirmed
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.confirmedOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Confirmed Orders</p>
//                 </div>

//                 {/* Delivered Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <Truck className="text-[#9b59b6]" size={32} />
//                         <span className="bg-purple-100 text-[#9b59b6] px-3 py-1 rounded-full text-xs font-semibold">
//                             Delivered
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.deliveredOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Delivered Orders</p>
//                 </div>

//                 {/* Total Revenue */}
//                 <div className="bg-gradient-to-br from-[#3498db] to-[#2ecc71] rounded-xl shadow-lg p-6 hover:shadow-xl transition-all text-white">
//                     <div className="flex items-center justify-between mb-4">
//                         <TrendingUp size={32} />
//                         <DollarSign size={24} />
//                     </div>
//                     <h3 className="mb-1 text-3xl font-bold">
//                         ₹{stats.totalRevenue || 0}
//                     </h3>
//                     <p className="text-sm text-white/80">Total Revenue</p>
//                 </div>
//             </div>

//             {/* Filter Buttons */}
//             <div className="flex flex-wrap gap-3 p-4 mb-6 bg-white shadow-lg rounded-xl">
//                 {['All', 'Pending', 'Confirmed', 'Delivered'].map((status) => (
//                     <button
//                         key={status}
//                         onClick={() => setFilterStatus(status)}
//                         className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
//                             filterStatus === status
//                                 ? 'bg-[#3498db] text-white shadow-lg'
//                                 : 'bg-gray-100 text-[#7f8c8d] hover:bg-gray-200'
//                         }`}
//                     >
//                         {status}
//                     </button>
//                 ))}
//             </div>

//             {/* User-wise Grouped Orders */}
//             {groupedUsers.length === 0 ? (
//                 <div className="p-20 text-center bg-white shadow-lg rounded-xl">
//                     <Package size={64} className="mx-auto mb-4 text-gray-400" />
//                     <h2 className="mb-2 text-2xl font-semibold text-gray-600">No Orders Found</h2>
//                     <p className="text-gray-500">Orders will appear here once customers place them</p>
//                 </div>
//             ) : (
//                 <div className="space-y-6">
//                     {groupedUsers.map((userGroup, index) => {
//                         const userId = userGroup.userDetails._id || userGroup.userDetails.email;
//                         const isExpanded = expandedUsers[userId];
//                         const totalUserAmount = userGroup.orders.reduce((sum, order) => sum + order.totalAmount, 0);
//                         const totalUserOrders = userGroup.orders.length;

//                         return (
//                             <div key={index} className="overflow-hidden transition-all duration-300 bg-white shadow-lg rounded-xl hover:shadow-2xl">
//                                 {/* User Header - Clickable */}
//                                 <div 
//                                     onClick={() => toggleUserExpansion(userId)}
//                                     className="bg-gradient-to-r from-[#2c3e50] to-[#3498db] text-white p-6 cursor-pointer hover:from-[#34495e] hover:to-[#5dade2] transition-all"
//                                 >
//                                     <div className="flex flex-wrap items-center justify-between gap-4">
//                                         {/* User Details */}
//                                         <div className="flex items-center gap-4">
//                                             <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20">
//                                                 <User size={24} />
//                                             </div>
//                                             <div>
//                                                 <div className="flex items-center gap-2 mb-1">
//                                                     <span className="text-xl font-bold">
//                                                         {userGroup.userDetails.username}
//                                                     </span>
//                                                 </div>
//                                                 <div className="flex items-center gap-2 text-sm text-white/80">
//                                                     <Mail size={14} />
//                                                     <span>{userGroup.userDetails.email}</span>
//                                                 </div>
//                                             </div>
//                                         </div>

//                                         {/* Order Stats */}
//                                         <div className="flex items-center gap-6">
//                                             <div className="text-center">
//                                                 <p className="mb-1 text-sm text-white/80">Total Orders</p>
//                                                 <p className="text-2xl font-bold">{totalUserOrders}</p>
//                                             </div>
//                                             <div className="text-center">
//                                                 <p className="mb-1 text-sm text-white/80">Total Spent</p>
//                                                 <p className="text-2xl font-bold">₹{totalUserAmount}</p>
//                                             </div>
//                                             <div>
//                                                 {isExpanded ? 
//                                                     <ChevronUp size={28} className="text-white/80" /> : 
//                                                     <ChevronDown size={28} className="text-white/80" />
//                                                 }
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* Orders List - Collapsible */}
//                                 {isExpanded && (
//                                     <div className="p-6 space-y-6 bg-gray-50">
//                                         {userGroup.orders.map((order, orderIdx) => (
//                                             <div key={orderIdx} className="overflow-hidden transition-all bg-white shadow-md rounded-xl hover:shadow-lg">
//                                                 {/* Order Header */}
//                                                 <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-gray-100">
//                                                     <div>
//                                                         <p className="mb-1 text-sm text-gray-600">Order ID</p>
//                                                         <p className="font-mono font-semibold text-[#2c3e50]">
//                                                             #{order._id?.slice(-8).toUpperCase()}
//                                                         </p>
//                                                     </div>
//                                                     <div>
//                                                         <div className="flex items-center gap-2 text-sm text-gray-600">
//                                                             <Calendar size={16} />
//                                                             <span>
//                                                                 {new Date(order.date).toLocaleDateString('en-IN', {
//                                                                     day: 'numeric',
//                                                                     month: 'short',
//                                                                     year: 'numeric',
//                                                                     hour: '2-digit',
//                                                                     minute: '2-digit'
//                                                                 })}
//                                                             </span>
//                                                         </div>
//                                                     </div>
//                                                     <div className="text-right">
//                                                         <p className="mb-1 text-sm text-gray-600">Amount</p>
//                                                         <p className="text-2xl font-bold text-[#3498db]">₹{order.totalAmount}</p>
//                                                     </div>
//                                                     <div>
//                                                         <p className="mb-2 text-sm text-gray-600">Status</p>
//                                                         <select
//                                                             value={order.status}
//                                                             onChange={(e) => handleStatusChange(order._id, e.target.value)}
//                                                             onClick={(e) => e.stopPropagation()}
//                                                             className="px-4 py-2 rounded-lg text-[#2c3e50] font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#3498db] bg-white border-2 border-gray-300"
//                                                         >
//                                                             <option value="Pending">Pending</option>
//                                                             <option value="Confirmed">Confirmed</option>
//                                                             <option value="Shipped">Shipped</option>
//                                                             <option value="Delivered">Delivered</option>
//                                                             <option value="Cancelled">Cancelled</option>
//                                                         </select>
//                                                     </div>
//                                                 </div>

//                                                 {/* Order Items */}
//                                                 <div className="p-4">
//                                                     <h4 className="flex items-center gap-2 mb-3 text-sm font-semibold text-gray-600">
//                                                         <Package size={16} />
//                                                         Items ({order.items.length})
//                                                     </h4>
//                                                     <div className="space-y-3">
//                                                         {order.items.map((item, idx) => (
//                                                             <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
//                                                                 <img 
//                                                                     src={item.image} 
//                                                                     alt={item.name} 
//                                                                     className="object-cover w-16 h-16 rounded-lg shadow-sm"
//                                                                 />
//                                                                 <div className="flex-1">
//                                                                     <h5 className="font-semibold text-[#2c3e50] text-sm">{item.name}</h5>
//                                                                     <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
//                                                                 </div>
//                                                                 <div className="text-right">
//                                                                     <p className="font-bold text-[#3498db]">₹{item.price}</p>
//                                                                     <p className="text-xs text-gray-500">₹{item.price * item.quantity}</p>
//                                                                 </div>
//                                                             </div>
//                                                         ))}
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 )}
//                             </div>
//                         );
//                     })}
//                 </div>
//             )}
//         </div>
//     )
// }

// export default AdminOrders





// import React, { useEffect, useState } from 'react'
// import { Package, User, Mail, Calendar, DollarSign, TrendingUp, ShoppingBag, Clock, CheckCircle, Truck, ChevronDown, ChevronUp } from 'lucide-react'

// const AdminOrders = () => {
//     const [orders, setOrders] = useState([]);
//     const [stats, setStats] = useState({});
//     const [loading, setLoading] = useState(true);
//     const [filterStatus, setFilterStatus] = useState('All');
//     const [expandedUsers, setExpandedUsers] = useState({});

//     useEffect(() => {
//         fetchOrders();
//         fetchStats();
//     }, []);

//     const fetchOrders = async () => {
//         try {
//             const response = await fetch('http://localhost:4030/allorders');
//             const data = await response.json();
//             setOrders(data);
//             setLoading(false);
//         } catch (error) {
//             console.log(error);
//             setLoading(false);
//         }
//     }

//     const fetchStats = async () => {
//         try {
//             const response = await fetch('http://localhost:4030/orderstats');
//             const data = await response.json();
//             setStats(data);
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     const handleStatusChange = async (orderId, newStatus) => {
//         try {
//             const response = await fetch('http://localhost:4030/updateorderstatus', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     orderId: orderId,
//                     status: newStatus
//                 })
//             });
//             const data = await response.json();
//             if(data.success){
//                 fetchOrders();
//                 fetchStats();
//             }
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     // User ke saare orders ko group karein
//     const groupOrdersByUser = (orders) => {
//         const grouped = {};
//         orders.forEach(order => {
//             const userId = order.userDetails._id || order.userDetails.email;
//             if (!grouped[userId]) {
//                 grouped[userId] = {
//                     userDetails: order.userDetails,
//                     orders: []
//                 };
//             }
//             grouped[userId].orders.push(order);
//         });
//         return Object.values(grouped);
//     }

//     const toggleUserExpansion = (userId) => {
//         setExpandedUsers(prev => ({
//             ...prev,
//             [userId]: !prev[userId]
//         }));
//     }

//     const filteredOrders = filterStatus === 'All' 
//         ? orders 
//         : orders.filter(order => order.status === filterStatus);

//     const groupedUsers = groupOrdersByUser(filteredOrders);

//     if(loading){
//         return (
//             <div className="flex items-center justify-center min-h-screen">
//                 <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#3498db]"></div>
//             </div>
//         )
//     }

//     return (
//         <div className="bg-[#f8f9fa] min-h-screen py-16 px-6 md:px-12 lg:px-20 w-full">
//             {/* Header */}
//             <div className="mb-8">
//                 <h1 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-2">
//                     Admin Dashboard
//                 </h1>
//                 <p className="text-[#7f8c8d]">Manage all customer orders</p>
//             </div>

//             {/* Statistics Cards */}
//             <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-5">
//                 {/* Total Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <ShoppingBag className="text-[#3498db]" size={32} />
//                         <span className="bg-blue-100 text-[#3498db] px-3 py-1 rounded-full text-xs font-semibold">
//                             Total
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.totalOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Total Orders</p>
//                 </div>

//                 {/* Pending Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <Clock className="text-[#f39c12]" size={32} />
//                         <span className="bg-orange-100 text-[#f39c12] px-3 py-1 rounded-full text-xs font-semibold">
//                             Pending
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.pendingOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Pending Orders</p>
//                 </div>

//                 {/* Confirmed Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <CheckCircle className="text-[#2ecc71]" size={32} />
//                         <span className="bg-green-100 text-[#2ecc71] px-3 py-1 rounded-full text-xs font-semibold">
//                             Confirmed
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.confirmedOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Confirmed Orders</p>
//                 </div>

//                 {/* Delivered Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <Truck className="text-[#9b59b6]" size={32} />
//                         <span className="bg-purple-100 text-[#9b59b6] px-3 py-1 rounded-full text-xs font-semibold">
//                             Delivered
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.deliveredOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Delivered Orders</p>
//                 </div>

//                 {/* Total Revenue */}
//                 <div className="bg-gradient-to-br from-[#3498db] to-[#2ecc71] rounded-xl shadow-lg p-6 hover:shadow-xl transition-all text-white">
//                     <div className="flex items-center justify-between mb-4">
//                         <TrendingUp size={32} />
//                         <DollarSign size={24} />
//                     </div>
//                     <h3 className="mb-1 text-3xl font-bold">
//                         ₹{stats.totalRevenue || 0}
//                     </h3>
//                     <p className="text-sm text-white/80">Total Revenue</p>
//                 </div>
//             </div>

//             {/* Filter Buttons */}
//             <div className="flex flex-wrap gap-3 p-4 mb-6 bg-white shadow-lg rounded-xl">
//                 {['All', 'Pending', 'Confirmed', 'Delivered'].map((status) => (
//                     <button
//                         key={status}
//                         onClick={() => setFilterStatus(status)}
//                         className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
//                             filterStatus === status
//                                 ? 'bg-[#3498db] text-white shadow-lg'
//                                 : 'bg-gray-100 text-[#7f8c8d] hover:bg-gray-200'
//                         }`}
//                     >
//                         {status}
//                     </button>
//                 ))}
//             </div>

//             {/* User-wise Grouped Orders */}
//             {groupedUsers.length === 0 ? (
//                 <div className="p-20 text-center bg-white shadow-lg rounded-xl">
//                     <Package size={64} className="mx-auto mb-4 text-gray-400" />
//                     <h2 className="mb-2 text-2xl font-semibold text-gray-600">No Orders Found</h2>
//                     <p className="text-gray-500">Orders will appear here once customers place them</p>
//                 </div>
//             ) : (
//                 <div className="space-y-6">
//                     {groupedUsers.map((userGroup, index) => {
//                         const userId = userGroup.userDetails._id || userGroup.userDetails.email;
//                         const isExpanded = expandedUsers[userId];
//                         const totalUserAmount = userGroup.orders.reduce((sum, order) => sum + order.totalAmount, 0);
//                         const totalUserOrders = userGroup.orders.length;

//                         return (
//                             <div key={index} className="overflow-hidden transition-all duration-300 bg-white shadow-lg rounded-xl hover:shadow-2xl">
//                                 {/* User Header - Clickable */}
//                                 <div 
//                                     onClick={() => toggleUserExpansion(userId)}
//                                     className="bg-gradient-to-r from-[#2c3e50] to-[#3498db] text-white p-6 cursor-pointer hover:from-[#34495e] hover:to-[#5dade2] transition-all"
//                                 >
//                                     <div className="flex flex-wrap items-center justify-between gap-4">
//                                         {/* User Details */}
//                                         <div className="flex items-center gap-4">
//                                             <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20">
//                                                 <User size={24} />
//                                             </div>
//                                             <div>
//                                                 <div className="flex items-center gap-2 mb-1">
//                                                     <span className="text-xl font-bold">
//                                                         {userGroup.userDetails.username}
//                                                     </span>
//                                                 </div>
//                                                 <div className="flex items-center gap-2 text-sm text-white/80">
//                                                     <Mail size={14} />
//                                                     <span>{userGroup.userDetails.email}</span>
//                                                 </div>
//                                             </div>
//                                         </div>

//                                         {/* Order Stats */}
//                                         <div className="flex items-center gap-6">
//                                             <div className="text-center">
//                                                 <p className="mb-1 text-sm text-white/80">Total Orders</p>
//                                                 <p className="text-2xl font-bold">{totalUserOrders}</p>
//                                             </div>
//                                             <div className="text-center">
//                                                 <p className="mb-1 text-sm text-white/80">Total Spent</p>
//                                                 <p className="text-2xl font-bold">₹{totalUserAmount}</p>
//                                             </div>
//                                             <div>
//                                                 {isExpanded ? 
//                                                     <ChevronUp size={28} className="text-white/80" /> : 
//                                                     <ChevronDown size={28} className="text-white/80" />
//                                                 }
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* Orders List - Collapsible */}
//                                 {isExpanded && (
//                                     <div className="p-6 space-y-6 bg-gray-50">
//                                         {userGroup.orders.map((order, orderIdx) => (
//                                             <div key={orderIdx} className="overflow-hidden transition-all bg-white shadow-md rounded-xl hover:shadow-lg">
//                                                 {/* Order Header */}
//                                                 <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-gray-100">
//                                                     <div>
//                                                         <p className="mb-1 text-sm text-gray-600">Order ID</p>
//                                                         <p className="font-mono font-semibold text-[#2c3e50]">
//                                                             #{order._id?.slice(-8).toUpperCase()}
//                                                         </p>
//                                                     </div>
//                                                     <div>
//                                                         <div className="flex items-center gap-2 text-sm text-gray-600">
//                                                             <Calendar size={16} />
//                                                             <span>
//                                                                 {new Date(order.date).toLocaleDateString('en-IN', {
//                                                                     day: 'numeric',
//                                                                     month: 'short',
//                                                                     year: 'numeric',
//                                                                     hour: '2-digit',
//                                                                     minute: '2-digit'
//                                                                 })}
//                                                             </span>
//                                                         </div>
//                                                     </div>
//                                                     <div className="text-right">
//                                                         <p className="mb-1 text-sm text-gray-600">Amount</p>
//                                                         <p className="text-2xl font-bold text-[#3498db]">₹{order.totalAmount}</p>
//                                                     </div>
//                                                     <div>
//                                                         <p className="mb-2 text-sm text-gray-600">Status</p>
//                                                         <select
//                                                             value={order.status}
//                                                             onChange={(e) => handleStatusChange(order._id, e.target.value)}
//                                                             onClick={(e) => e.stopPropagation()}
//                                                             className="px-4 py-2 rounded-lg text-[#2c3e50] font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#3498db] bg-white border-2 border-gray-300"
//                                                         >
//                                                             <option value="Pending">Pending</option>
//                                                             <option value="Confirmed">Confirmed</option>
//                                                             <option value="Shipped">Shipped</option>
//                                                             <option value="Delivered">Delivered</option>
//                                                             <option value="Cancelled">Cancelled</option>
//                                                         </select>
//                                                     </div>
//                                                 </div>

//                                                 {/* Order Items */}
//                                                 <div className="p-4">
//                                                     <h4 className="flex items-center gap-2 mb-3 text-sm font-semibold text-gray-600">
//                                                         <Package size={16} />
//                                                         Items ({order.items.length})
//                                                     </h4>
//                                                     <div className="space-y-3">
//                                                         {order.items.map((item, idx) => (
//                                                             <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
//                                                                 <img 
//                                                                     src={item.image} 
//                                                                     alt={item.name} 
//                                                                     className="object-cover w-16 h-16 rounded-lg shadow-sm"
//                                                                 />
//                                                                 <div className="flex-1">
//                                                                     <h5 className="font-semibold text-[#2c3e50] text-sm">{item.name}</h5>
//                                                                     <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
//                                                                 </div>
//                                                                 <div className="text-right">
//                                                                     <p className="font-bold text-[#3498db]">₹{item.price}</p>
//                                                                     <p className="text-xs text-gray-500">₹{item.price * item.quantity}</p>
//                                                                 </div>
//                                                             </div>
//                                                         ))}
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 )}
//                             </div>
//                         );
//                     })}
//                 </div>
//             )}
//         </div>
//     )
// }

// export default AdminOrders















// import React, { useEffect, useState } from 'react'
// import { Package, User, Mail, Calendar, DollarSign, TrendingUp, ShoppingBag, Clock, CheckCircle, Truck, ChevronDown, ChevronUp } from 'lucide-react'

// const AdminOrders = () => {
//     const [orders, setOrders] = useState([]);
//     const [stats, setStats] = useState({});
//     const [loading, setLoading] = useState(true);
//     const [filterStatus, setFilterStatus] = useState('All');
//     const [expandedUsers, setExpandedUsers] = useState({});

//     useEffect(() => {
//         fetchOrders();
//         fetchStats();

//         // Auto-refresh har 5 seconds me
//         const interval = setInterval(() => {
//             fetchOrders();
//             fetchStats();
//         }, 5000);

//         return () => clearInterval(interval);
//     }, []);

//     const fetchOrders = async () => {
//         try {
//             const response = await fetch('http://localhost:4030/allorders');
//             const data = await response.json();
//             if(data && Array.isArray(data)) {
//                 setOrders(data);
//             }
//             setLoading(false);
//         } catch (error) {
//             console.log(error);
//             setLoading(false);
//         }
//     }

//     const fetchStats = async () => {
//         try {
//             const response = await fetch('http://localhost:4030/orderstats');
//             const data = await response.json();
//             if(data) {
//                 setStats(data);
//             }
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     const handleStatusChange = async (orderId, newStatus) => {
//         try {
//             const response = await fetch('http://localhost:4030/updateorderstatus', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     orderId: orderId,
//                     status: newStatus
//                 })
//             });
//             const data = await response.json();
//             if(data.success){
//                 // Instantly update without refresh
//                 await fetchOrders();
//                 await fetchStats();
//             }
//         } catch (error) {
//             console.log(error);
//         }
//     }

//     // User ke saare orders ko group karein with proper error handling
//     const groupOrdersByUser = (orders) => {
//         if(!orders || !Array.isArray(orders)) return [];
        
//         const grouped = {};
//         orders.forEach(order => {
//             if(!order || !order.userDetails) return;
            
//             const userId = order.userDetails._id || order.userDetails.email;
//             if (!grouped[userId]) {
//                 grouped[userId] = {
//                     userDetails: order.userDetails,
//                     orders: []
//                 };
//             }
//             grouped[userId].orders.push(order);
//         });
        
//         // Sort by latest order first
//         return Object.values(grouped).sort((a, b) => {
//             const latestA = Math.max(...a.orders.map(o => new Date(o.date)));
//             const latestB = Math.max(...b.orders.map(o => new Date(o.date)));
//             return latestB - latestA;
//         });
//     }

//     const toggleUserExpansion = (userId) => {
//         setExpandedUsers(prev => ({
//             ...prev,
//             [userId]: !prev[userId]
//         }));
//     }

//     const filteredOrders = filterStatus === 'All' 
//         ? orders 
//         : orders.filter(order => order.status === filterStatus);

//     const groupedUsers = groupOrdersByUser(filteredOrders);

//     if(loading){
//         return (
//             <div className="flex items-center justify-center min-h-screen">
//                 <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#3498db]"></div>
//             </div>
//         )
//     }

//     return (
//         <div className="bg-[#f8f9fa] min-h-screen w-full overflow-hidden">
//             <div className="h-screen px-6 py-16 overflow-y-auto md:px-12 lg:px-20">
//             {/* Header */}
//             <div className="mb-8">
//                 <h1 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-2">
//                     Admin Dashboard
//                 </h1>
//                 <p className="text-[#7f8c8d]">Manage all customer orders • Auto-updates every 5 seconds</p>
//             </div>

//             {/* Statistics Cards */}
//             <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-5">
//                 {/* Total Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <ShoppingBag className="text-[#3498db]" size={32} />
//                         <span className="bg-blue-100 text-[#3498db] px-3 py-1 rounded-full text-xs font-semibold">
//                             Total
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.totalOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Total Orders</p>
//                 </div>

//                 {/* Pending Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <Clock className="text-[#f39c12]" size={32} />
//                         <span className="bg-orange-100 text-[#f39c12] px-3 py-1 rounded-full text-xs font-semibold">
//                             Pending
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.pendingOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Pending Orders</p>
//                 </div>

//                 {/* Confirmed Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <CheckCircle className="text-[#2ecc71]" size={32} />
//                         <span className="bg-green-100 text-[#2ecc71] px-3 py-1 rounded-full text-xs font-semibold">
//                             Confirmed
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.confirmedOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Confirmed Orders</p>
//                 </div>

//                 {/* Delivered Orders */}
//                 <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
//                     <div className="flex items-center justify-between mb-4">
//                         <Truck className="text-[#9b59b6]" size={32} />
//                         <span className="bg-purple-100 text-[#9b59b6] px-3 py-1 rounded-full text-xs font-semibold">
//                             Delivered
//                         </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
//                         {stats.deliveredOrders || 0}
//                     </h3>
//                     <p className="text-[#7f8c8d] text-sm">Delivered Orders</p>
//                 </div>

//                 {/* Total Revenue */}
//                 <div className="bg-gradient-to-br from-[#3498db] to-[#2ecc71] rounded-xl shadow-lg p-6 hover:shadow-xl transition-all text-white">
//                     <div className="flex items-center justify-between mb-4">
//                         <TrendingUp size={32} />
//                         <DollarSign size={24} />
//                     </div>
//                     <h3 className="mb-1 text-3xl font-bold">
//                         ₹{stats.totalRevenue || 0}
//                     </h3>
//                     <p className="text-sm text-white/80">Total Revenue</p>
//                 </div>
//             </div>

//             {/* Filter Buttons */}
//             <div className="flex flex-wrap gap-3 p-4 mb-6 bg-white shadow-lg rounded-xl">
//                 {['All', 'Pending', 'Confirmed', 'Delivered'].map((status) => (
//                     <button
//                         key={status}
//                         onClick={() => setFilterStatus(status)}
//                         className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
//                             filterStatus === status
//                                 ? 'bg-[#3498db] text-white shadow-lg'
//                                 : 'bg-gray-100 text-[#7f8c8d] hover:bg-gray-200'
//                         }`}
//                     >
//                         {status}
//                     </button>
//                 ))}
//             </div>

//             {/* User-wise Grouped Orders */}
//             {groupedUsers.length === 0 ? (
//                 <div className="p-20 text-center bg-white shadow-lg rounded-xl">
//                     <Package size={64} className="mx-auto mb-4 text-gray-400" />
//                     <h2 className="mb-2 text-2xl font-semibold text-gray-600">No Orders Found</h2>
//                     <p className="text-gray-500">Orders will appear here once customers place them</p>
//                 </div>
//             ) : (
//                 <div className="space-y-6">
//                     {groupedUsers.map((userGroup, index) => {
//                         const userId = userGroup.userDetails._id || userGroup.userDetails.email;
//                         const isExpanded = expandedUsers[userId];
//                         const totalUserAmount = userGroup.orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
//                         const totalUserOrders = userGroup.orders.length;

//                         return (
//                             <div key={userId || index} className="overflow-hidden transition-all duration-300 bg-white shadow-lg rounded-xl hover:shadow-2xl">
//                                 {/* User Header - Clickable */}
//                                 <div 
//                                     onClick={() => toggleUserExpansion(userId)}
//                                     className="bg-gradient-to-r from-[#2c3e50] to-[#3498db] text-white p-6 cursor-pointer hover:from-[#34495e] hover:to-[#5dade2] transition-all"
//                                 >
//                                     <div className="flex flex-wrap items-center justify-between gap-4">
//                                         {/* User Details */}
//                                         <div className="flex items-center gap-4">
//                                             <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20">
//                                                 <User size={24} />
//                                             </div>
//                                             <div>
//                                                 <div className="flex items-center gap-2 mb-1">
//                                                     <span className="text-xl font-bold">
//                                                         {userGroup.userDetails.username || 'Guest User'}
//                                                     </span>
//                                                 </div>
//                                                 <div className="flex items-center gap-2 text-sm text-white/80">
//                                                     <Mail size={14} />
//                                                     <span>{userGroup.userDetails.email || 'N/A'}</span>
//                                                 </div>
//                                             </div>
//                                         </div>

//                                         {/* Order Stats */}
//                                         <div className="flex items-center gap-6">
//                                             <div className="text-center">
//                                                 <p className="mb-1 text-sm text-white/80">Total Orders</p>
//                                                 <p className="text-2xl font-bold">{totalUserOrders}</p>
//                                             </div>
//                                             <div className="text-center">
//                                                 <p className="mb-1 text-sm text-white/80">Total Spent</p>
//                                                 <p className="text-2xl font-bold">₹{totalUserAmount}</p>
//                                             </div>
//                                             <div>
//                                                 {isExpanded ? 
//                                                     <ChevronUp size={28} className="text-white/80" /> : 
//                                                     <ChevronDown size={28} className="text-white/80" />
//                                                 }
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* Orders List - Collapsible */}
//                                 {isExpanded && (
//                                     <div className="p-6 space-y-6 bg-gray-50">
//                                         {userGroup.orders.map((order, orderIdx) => (
//                                             <div key={order._id || orderIdx} className="overflow-hidden transition-all bg-white shadow-md rounded-xl hover:shadow-lg">
//                                                 {/* Order Header */}
//                                                 <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-gray-100">
//                                                     <div>
//                                                         <p className="mb-1 text-sm text-gray-600">Order ID</p>
//                                                         <p className="font-mono font-semibold text-[#2c3e50]">
//                                                             #{order._id?.slice(-8).toUpperCase() || 'N/A'}
//                                                         </p>
//                                                     </div>
//                                                     <div>
//                                                         <div className="flex items-center gap-2 text-sm text-gray-600">
//                                                             <Calendar size={16} />
//                                                             <span>
//                                                                 {new Date(order.date).toLocaleDateString('en-IN', {
//                                                                     day: 'numeric',
//                                                                     month: 'short',
//                                                                     year: 'numeric',
//                                                                     hour: '2-digit',
//                                                                     minute: '2-digit'
//                                                                 })}
//                                                             </span>
//                                                         </div>
//                                                     </div>
//                                                     <div className="text-center">
//                                                         <p className="mb-1 text-sm text-gray-600">Payment Method</p>
//                                                         <p className="inline-block px-3 py-1 text-xs font-semibold text-white rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
//                                                             {order.paymentMethod?.toUpperCase() || 'N/A'}
//                                                         </p>
//                                                     </div>
//                                                     <div className="text-right">
//                                                         <p className="mb-1 text-sm text-gray-600">Amount</p>
//                                                         <p className="text-2xl font-bold text-[#3498db]">₹{order.totalAmount || 0}</p>
//                                                     </div>
//                                                     <div>
//                                                         <p className="mb-2 text-sm text-gray-600">Status</p>
//                                                         <select
//                                                             value={order.status}
//                                                             onChange={(e) => handleStatusChange(order._id, e.target.value)}
//                                                             onClick={(e) => e.stopPropagation()}
//                                                             className="px-4 py-2 rounded-lg text-[#2c3e50] font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#3498db] bg-white border-2 border-gray-300"
//                                                         >
//                                                             <option value="Pending">Pending</option>
//                                                             <option value="Confirmed">Confirmed</option>
//                                                             <option value="Shipped">Shipped</option>
//                                                             <option value="Delivered">Delivered</option>
//                                                             <option value="Cancelled">Cancelled</option>
//                                                         </select>
//                                                     </div>
//                                                 </div>

//                                                 {/* Order Items - HORIZONTAL SLIDER */}
//                                                 <div className="p-4">
//                                                     <h4 className="flex items-center gap-2 mb-3 text-sm font-semibold text-gray-600">
//                                                         <Package size={16} />
//                                                         Items ({order.items?.length || 0})
//                                                     </h4>
                                                    
//                                                     {/* Horizontal Scrollable Container */}
//                                                     <div className="pb-2 overflow-x-auto">
//                                                         <div className="flex gap-3 min-w-max">
//                                                             {order.items?.map((item, idx) => (
//                                                                 <div key={idx} className="flex items-center flex-shrink-0 w-64 gap-3 p-3 border border-gray-200 rounded-lg bg-gray-50">
//                                                                     <img 
//                                                                         src={item.image} 
//                                                                         alt={item.name || 'Product'} 
//                                                                         className="flex-shrink-0 object-cover w-16 h-16 rounded-lg shadow-sm"
//                                                                     />
//                                                                     <div className="flex-1 min-w-0">
//                                                                         <h5 className="font-semibold text-[#2c3e50] text-sm truncate">{item.name || 'Product'}</h5>
//                                                                         <p className="text-xs text-gray-600">Qty: {item.quantity || 1}</p>
//                                                                         <div className="flex items-center justify-between mt-1">
//                                                                             <p className="font-bold text-[#3498db] text-sm">₹{item.price || 0}</p>
//                                                                             <p className="text-xs text-gray-500">Total: ₹{(item.price || 0) * (item.quantity || 1)}</p>
//                                                                         </div>
//                                                                     </div>
//                                                                 </div>
//                                                             )) || <p className="text-sm text-gray-500">No items</p>}
//                                                         </div>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 )}
//                             </div>
//                         );
//                     })}
//                 </div>
//             )}
//         </div>
//         </div>
//     )
// }

// export default AdminOrders









import React, { useEffect, useState } from 'react'
import { Package, User, Mail, Calendar, DollarSign, TrendingUp, ShoppingBag, Clock, CheckCircle, Truck, ChevronDown, ChevronUp } from 'lucide-react'

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState('All');
    const [expandedUsers, setExpandedUsers] = useState({});

    useEffect(() => {
        fetchOrders();
        fetchStats();

        // Auto-refresh har 5 seconds me
        const interval = setInterval(() => {
            fetchOrders();
            fetchStats();
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await fetch('http://localhost:4030/allorders');
            const data = await response.json();
            if(data && Array.isArray(data)) {
                setOrders(data);
            }
            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }

    const fetchStats = async () => {
        try {
            const response = await fetch('http://localhost:4030/orderstats');
            const data = await response.json();
            if(data) {
                setStats(data);
            }
        } catch (error) {
            console.log(error);
        }
    }

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            const response = await fetch('http://localhost:4030/updateorderstatus', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    orderId: orderId,
                    status: newStatus
                })
            });
            const data = await response.json();
            if(data.success){
                // Instantly update without refresh
                await fetchOrders();
                await fetchStats();
            }
        } catch (error) {
            console.log(error);
        }
    }

    // User ke saare orders ko group karein with proper error handling
    const groupOrdersByUser = (orders) => {
        if(!orders || !Array.isArray(orders)) return [];
        
        const grouped = {};
        orders.forEach(order => {
            if(!order || !order.userDetails) return;
            
            const userId = order.userDetails._id || order.userDetails.email;
            if (!grouped[userId]) {
                grouped[userId] = {
                    userDetails: order.userDetails,
                    orders: []
                };
            }
            grouped[userId].orders.push(order);
        });
        
        // Sort by latest order first
        return Object.values(grouped).sort((a, b) => {
            const latestA = Math.max(...a.orders.map(o => new Date(o.date)));
            const latestB = Math.max(...b.orders.map(o => new Date(o.date)));
            return latestB - latestA;
        });
    }

    const toggleUserExpansion = (userId) => {
        setExpandedUsers(prev => ({
            ...prev,
            [userId]: !prev[userId]
        }));
    }

    const filteredOrders = filterStatus === 'All' 
        ? orders 
        : orders.filter(order => order.status === filterStatus);

    const groupedUsers = groupOrdersByUser(filteredOrders);

    if(loading){
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#3498db]"></div>
            </div>
        )
    }

    return (
        <div className="bg-[#f8f9fa] min-h-screen w-full overflow-hidden">
            <div className="h-screen px-6 py-16 overflow-y-auto md:px-12 lg:px-20">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-2">
                    Admin Dashboard
                </h1>
                <p className="text-[#7f8c8d]">Manage all customer orders • Auto-updates every 5 seconds</p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-5">
                {/* Total Orders */}
                <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                        <ShoppingBag className="text-[#3498db]" size={32} />
                        <span className="bg-blue-100 text-[#3498db] px-3 py-1 rounded-full text-xs font-semibold">
                            Total
                        </span>
                    </div>
                    <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
                        {stats.totalOrders || 0}
                    </h3>
                    <p className="text-[#7f8c8d] text-sm">Total Orders</p>
                </div>

                {/* Pending Orders */}
                <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                        <Clock className="text-[#f39c12]" size={32} />
                        <span className="bg-orange-100 text-[#f39c12] px-3 py-1 rounded-full text-xs font-semibold">
                            Pending
                        </span>
                    </div>
                    <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
                        {stats.pendingOrders || 0}
                    </h3>
                    <p className="text-[#7f8c8d] text-sm">Pending Orders</p>
                </div>

                {/* Confirmed Orders */}
                <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                        <CheckCircle className="text-[#2ecc71]" size={32} />
                        <span className="bg-green-100 text-[#2ecc71] px-3 py-1 rounded-full text-xs font-semibold">
                            Confirmed
                        </span>
                    </div>
                    <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
                        {stats.confirmedOrders || 0}
                    </h3>
                    <p className="text-[#7f8c8d] text-sm">Confirmed Orders</p>
                </div>

                {/* Delivered Orders */}
                <div className="p-6 transition-all bg-white shadow-lg rounded-xl hover:shadow-xl">
                    <div className="flex items-center justify-between mb-4">
                        <Truck className="text-[#9b59b6]" size={32} />
                        <span className="bg-purple-100 text-[#9b59b6] px-3 py-1 rounded-full text-xs font-semibold">
                            Delivered
                        </span>
                    </div>
                    <h3 className="text-3xl font-bold text-[#2c3e50] mb-1">
                        {stats.deliveredOrders || 0}
                    </h3>
                    <p className="text-[#7f8c8d] text-sm">Delivered Orders</p>
                </div>

                {/* Total Revenue */}
                <div className="bg-gradient-to-br from-[#3498db] to-[#2ecc71] rounded-xl shadow-lg p-6 hover:shadow-xl transition-all text-white">
                    <div className="flex items-center justify-between mb-4">
                        <TrendingUp size={32} />
                        <DollarSign size={24} />
                    </div>
                    <h3 className="mb-1 text-3xl font-bold">
                        ₹{stats.totalRevenue || 0}
                    </h3>
                    <p className="text-sm text-white/80">Total Revenue</p>
                </div>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-3 p-4 mb-6 bg-white shadow-lg rounded-xl">
                {['All', 'Pending', 'Confirmed', 'Delivered'].map((status) => (
                    <button
                        key={status}
                        onClick={() => setFilterStatus(status)}
                        className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                            filterStatus === status
                                ? 'bg-[#3498db] text-white shadow-lg'
                                : 'bg-gray-100 text-[#7f8c8d] hover:bg-gray-200'
                        }`}
                    >
                        {status}
                    </button>
                ))}
            </div>

            {/* User-wise Grouped Orders */}
            {groupedUsers.length === 0 ? (
                <div className="p-20 text-center bg-white shadow-lg rounded-xl">
                    <Package size={64} className="mx-auto mb-4 text-gray-400" />
                    <h2 className="mb-2 text-2xl font-semibold text-gray-600">No Orders Found</h2>
                    <p className="text-gray-500">Orders will appear here once customers place them</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {groupedUsers.map((userGroup, index) => {
                        const userId = userGroup.userDetails._id || userGroup.userDetails.email;
                        const isExpanded = expandedUsers[userId];
                        const totalUserAmount = userGroup.orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
                        const totalUserOrders = userGroup.orders.length;

                        return (
                            <div key={userId || index} className="overflow-hidden transition-all duration-300 bg-white shadow-lg rounded-xl hover:shadow-2xl">
                                {/* User Header - Clickable */}
                                <div 
                                    onClick={() => toggleUserExpansion(userId)}
                                    className="bg-gradient-to-r from-[#2c3e50] to-[#3498db] text-white p-6 cursor-pointer hover:from-[#34495e] hover:to-[#5dade2] transition-all"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-4">
                                        {/* User Details */}
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20">
                                                <User size={24} />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-xl font-bold">
                                                        {userGroup.userDetails.username || 'Guest User'}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-white/80">
                                                    <Mail size={14} />
                                                    <span>{userGroup.userDetails.email || 'N/A'}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Order Stats */}
                                        <div className="flex items-center gap-6">
                                            <div className="text-center">
                                                <p className="mb-1 text-sm text-white/80">Total Orders</p>
                                                <p className="text-2xl font-bold">{totalUserOrders}</p>
                                            </div>
                                            <div className="text-center">
                                                <p className="mb-1 text-sm text-white/80">Total Spent</p>
                                                <p className="text-2xl font-bold">₹{totalUserAmount}</p>
                                            </div>
                                            <div>
                                                {isExpanded ? 
                                                    <ChevronUp size={28} className="text-white/80" /> : 
                                                    <ChevronDown size={28} className="text-white/80" />
                                                }
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Orders List - Collapsible */}
                                {isExpanded && (
                                    <div className="p-6 space-y-6 bg-gray-50">
                                        {userGroup.orders.map((order, orderIdx) => (
                                            <div key={order._id || orderIdx} className="overflow-hidden transition-all bg-white shadow-md rounded-xl hover:shadow-lg">
                                                {/* Order Header */}
                                                <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-gray-100">
                                                    <div>
                                                        <p className="mb-1 text-sm text-gray-600">Order ID</p>
                                                        <p className="font-mono font-semibold text-[#2c3e50]">
                                                            #{order._id?.slice(-8).toUpperCase() || 'N/A'}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                                            <Calendar size={16} />
                                                            <span>
                                                                {new Date(order.date).toLocaleDateString('en-IN', {
                                                                    day: 'numeric',
                                                                    month: 'short',
                                                                    year: 'numeric',
                                                                    hour: '2-digit',
                                                                    minute: '2-digit'
                                                                })}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="text-center">
                                                        <p className="mb-1 text-sm text-gray-600">Payment Method</p>
                                                        <p className="inline-block px-3 py-1 text-xs font-semibold text-white rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
                                                            {order.paymentMethod?.toUpperCase() || 'N/A'}
                                                        </p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="mb-1 text-sm text-gray-600">Amount</p>
                                                        <p className="text-2xl font-bold text-[#3498db]">₹{order.totalAmount || 0}</p>
                                                    </div>
                                                    <div>
                                                        <p className="mb-2 text-sm text-gray-600">Status</p>
                                                        <select
                                                            value={order.status}
                                                            onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                                            onClick={(e) => e.stopPropagation()}
                                                            className="px-4 py-2 rounded-lg text-[#2c3e50] font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#3498db] bg-white border-2 border-gray-300"
                                                        >
                                                            <option value="Pending">Pending</option>
                                                            <option value="Confirmed">Confirmed</option>
                                                            <option value="Shipped">Shipped</option>
                                                            <option value="Delivered">Delivered</option>
                                                            <option value="Cancelled">Cancelled</option>
                                                        </select>
                                                    </div>
                                                </div>

                                                {/* Order Items - HORIZONTAL SLIDER */}
                                                <div className="p-4">
                                                    <h4 className="flex items-center gap-2 mb-3 text-sm font-semibold text-gray-600">
                                                        <Package size={16} />
                                                        Items ({order.items?.length || 0})
                                                    </h4>
                                                    
                                                    {/* Horizontal Scrollable Container */}
                                                    <div className="pb-2 overflow-x-auto">
                                                        <div className="flex gap-3 min-w-max">
                                                            {order.items?.map((item, idx) => (
                                                                <div key={idx} className="flex items-center flex-shrink-0 w-64 gap-3 p-3 border border-gray-200 rounded-lg bg-gray-50">
                                                                    <img 
                                                                        src={item.image} 
                                                                        alt={item.name || 'Product'} 
                                                                        className="flex-shrink-0 object-cover w-16 h-16 rounded-lg shadow-sm"
                                                                    />
                                                                    <div className="flex-1 min-w-0">
                                                                        <h5 className="font-semibold text-[#2c3e50] text-sm truncate">{item.name || 'Product'}</h5>
                                                                        <p className="text-xs text-gray-600">Qty: {item.quantity || 1}</p>
                                                                        <div className="flex items-center justify-between mt-1">
                                                                            <p className="font-bold text-[#3498db] text-sm">₹{item.price || 0}</p>
                                                                            <p className="text-xs text-gray-500">Total: ₹{(item.price || 0) * (item.quantity || 1)}</p>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )) || <p className="text-sm text-gray-500">No items</p>}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
        </div>
   

    )
}

export default AdminOrders









