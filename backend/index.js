// const port = 4030;
// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const multer = require("multer");
// const jwt = require("jsonwebtoken");
// const path = require("path");
// const cors = require("cors");


// app.use(express.json());
// app.use(cors());


// // CONNECTING BACKEND TO DATABASE
// mongoose.connect("mongodb+srv://dhruvsharma66672_db_user:dhruv123@cluster0.gp1hztm.mongodb.net/e-commerce11")
// .then(()=>console.log("Database Is Connected"))


// // API CREATION
// app.get('/',(req,res)=>{
//     res.send("Express Is Running");
// })

// // IMAGE STORAGE ENGINE
// const storage = multer.diskStorage({
//     destination:'./upload/images',
//     filename:(req,file,cb)=>{
//         return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
//     }
// })

// const upload = multer({storage});

// // ENDPOINT TO UPLOAD IMAGE
// app.use('/images', express.static('upload/images'));
// app.post('/upload',upload.single('product'),async(req,res)=>{
//     res.json({
//         success:true,
//         image_url:`http://localhost:${port}/images/${req.file.filename}`
//     })
// })


// // PRODUCT SCHEMA
// const Product = mongoose.model('Product',{
//     id:{
//         type:Number,
//         required:true,
//     },
//     name:{
//         type:String,
//         required:true,
//     },
//     image:{
//         type:String,
//         required:true,
//     },
//     description:{
// type:String,
// required:true,
//     },
//      old_price:{
//         type:Number,
//         required:true,
//     },
//      new_price:{
//         type:Number,
//         required:true,
//     },
//     category:{
//         type:String,
//         required:true,
//     },
//     date:{
//         type:Date,
//         default:Date.now,
//     },
//     available:{
//         type:Boolean,
//         default:true,
//     },
// })


// // ENDPOINT FOR ADD PRODUCT
// app.post('/addproduct', async(req,res)=>{
//     let products = await Product.find({});
//     let id;
//     if(products.length>0){
//         let last_product_array = products.slice(-1);
//         let last_product = last_product_array[0];
//         id = last_product.id + 1;
//     }
//     else{
//         id = 2;
//     }

//     const product = new Product({
//         id:id,
//         name:req.body.name,
//         image:req.body.image,
//         description:req.body.description,
//         old_price:req.body.old_price,
//         new_price:req.body.new_price,
//         category:req.body.category,
//     });

//     console.log(product);
//     await product.save();
//     console.log("Product Saved To Database");
//     res.json({
//         success:true,
//         name:req.body.name,
//     });
// })


// // ENDPOINT FOR REMOVE PRODUCT
// app.post('/removeproduct', async(req,res)=>{
//     let product = await Product.findOneAndDelete({id:req.body.id});
//     console.log("Product Removed From Database");
//     res.json({
//         success:true,
//     });
// })


// // ENDPOINT TO SHOW PRODUCTS
// app.get("/allproducts", async(req,res)=>{
//     const products = await Product.find({});
//     res.send(products);
// })


// // ENDPOINT FOR POPULAR IN WOMENS PRODUCTS
// app.get('/popularwomens', async(req,res)=>{
//     let products = await Product.find({category:"womens"});
//     let popular_in_womens = products.slice(1).slice(-8);
//     res.send(popular_in_womens);
// })

// // ENDPOINT FOR NEW ARRIVALS
// app.get('/newarrivals', async(req,res)=>{
//     let products = await Product.find({});
//     let new_arrivals = products.slice(0,8);
//     res.send(new_arrivals);
// })


// // USERS SCHEMA
// const Users = mongoose.model('Users',{
//     username:{
//         type:String,
//         required:true,
//     },
//     email:{
//         type:String,
//         unique:true,
//     },
//     password:{
//         type:String,
//         required:true,
//     },
//     date:{
//         type:Date,
//         default:Date.now,
//     },
//     cartData:{
//         type:Object,
//     },
//      wishlistData:{  // Add this
//         type:Array,
//         default:[]
//     }
// })


// // ENDPOINT FOR SIGNUP
// app.post("/signup", async(req,res)=>{
//     const check = await Users.findOne({email:req.body.email});
//     if(check){
//         res.status(401).json({success:false});
//     }

//     let cart = {};
//     for (i = 0; i <= 400 ; i++){
//         cart[i] = 0;
//     }

//     const user = new Users({
//         username:req.body.username,
//         email:req.body.email,
//         password:req.body.password,
//         cartData:cart,
//     });
//     await user.save();

//     const data = {
//         user:{
//     id:user.id
//         }
//     }

//     const token = jwt.sign(data,"secret_ecom");
//     res.json({success:true,token})
    
// })


// // ENDPOINT FOR LOGIN
// app.post('/login', async(req,res)=>{
//     let user = await Users.findOne({email:req.body.email});
//     if(user){
//         let passCompare = req.body.password === user.password;
//         if(passCompare){
//           const data = {
//             user:{
//                 id:user.id
//             }
//           }

//           const token = jwt.sign(data,"secret_ecom");
//           res.json({success:true,token})    
//         }
//         else{
//             res.json({success:false,error:"Wrong Password"})
//         }
//     }
//     else {
//                     res.json({success:false,error:"Wrong Email"})

//     }
// })



// // // Orders SCHEMA - Add this after Users schema
// // const Order = mongoose.model('Order',{
// //     userId:{
// //         type:String,
// //         required:true,
// //     },
// //     items:{
// //         type:Array,
// //         required:true,
// //     },
// //     totalAmount:{
// //         type:Number,
// //         required:true,
// //     },
// //     status:{
// //         type:String,
// //         default:'Pending',
// //     },
// //     date:{
// //         type:Date,
// //         default:Date.now,
// //     },
// // })



// const Order = mongoose.model('Order',{
//     userId:{
//         type:String,
//         required:true,
//     },
//     items:{
//         type:Array,
//         required:true,
//     },
//     totalAmount:{
//         type:Number,
//         required:true,
//     },
//     status:{
//         type:String,
//         default:'Pending',
//     },
//     // NEW PAYMENT FIELDS
//     paymentMethod:{
//         type:String,
//         enum:['cod', 'online'],
//         default:'cod',
//         required:true,
//     },
//     paymentStatus:{
//         type:String,
//         enum:['Pending', 'Completed', 'Failed'],
//         default:'Pending',
//     },
//     date:{
//         type:Date,
//         default:Date.now,
//     },
// })


// // MIDDLEWARE
// const fetchUser = async(req,res,next)=>{
// const token = req.header('auth-token');
// if(!token){
//     res.status(401).send({success:false,error:"Please Authenticate Using Valid Token.."})
// }

// else{
//     try {
//         const data = jwt.verify(token,"secret_ecom");
//         req.user = data.user;
//         next();
//     } catch (error) {
//         res.status(401).send({error:"Please Authenticate Using Valid Token..."})
//     }
// }
// }





// // ENDPOINT FOR ADD TO CART
// app.post('/addtocart',fetchUser, async(req,res)=>{
//     let userData = await Users.findOne({_id:req.user.id});
//     userData.cartData[req.body.itemId] += 1;
//     await Users.findOneAndUpdate({_id:req.user.id},{cartData:userData.cartData});
//     res.json("added")
// })

// // ENDPOINT FOR Remove From CART
// app.post('/removefromcart',fetchUser, async(req,res)=>{
//     let userData = await Users.findOne({_id:req.user.id});
//     if(userData.cartData[req.body.itemId]>0){
//         userData.cartData[req.body.itemId] -= 1;
//         await Users.findOneAndUpdate({_id:req.user.id},{cartData:userData.cartData});
//         res.json("Removed")
//     }
// })

// // ENDPOINT TO GET CART DATA
// app.post('/getcart',fetchUser,async(req,res)=>{
//     console.log("Get Cart");
//     let userData = await Users.findOne({_id:req.user.id})
//     res.json(userData.cartData);
// })



// app.get('/allusers',async(req,res)=>{
//     const users = await Users.find({});
//     res.json(users);
// })




// // ENDPOINT FOR CREATE ORDER - Add this before app.listen
// // app.post('/createorder', fetchUser, async(req,res)=>{
// //     try {
// //         const order = new Order({
// //             userId: req.user.id,
// //             items: req.body.items,
// //             totalAmount: req.body.totalAmount,
// //             status: 'Confirmed'
// //         });
// //         await order.save();

// //         // Clear user's cart after order
// //         await Users.findOneAndUpdate(
// //             {_id: req.user.id},
// //             {cartData: {}}
// //         );

// //         res.json({success:true, message:"Order placed successfully"});
// //     } catch (error) {
// //         res.status(500).json({success:false, error:error.message});
// //     }
// // })



// app.post('/createorder', fetchUser, async(req,res)=>{
//     try {
//         const userId = req.user.id;
//         const { items, totalAmount } = req.body;
        
//         // If items are passed directly (old method)
//         const order = new Order({
//             userId: userId,
//             items: items,
//             totalAmount: totalAmount,
//             status: 'Confirmed',
//             paymentMethod: 'cod',
//             paymentStatus: 'Pending'
//         });
        
//         await order.save();

//         // Clear user's cart after order
//         await Users.findOneAndUpdate(
//             {_id: userId},
//             {cartData: {}}
//         );

//         res.json({success:true, message:"Order placed successfully"});
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })



// // ENDPOINT TO GET USER ORDERS
// app.post('/myorders', fetchUser, async(req,res)=>{
//     try {
//         const orders = await Order.find({userId: req.user.id}).sort({date: -1});
//         res.json(orders);
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })




// // ENDPOINT FOR ADD TO WISHLIST
// app.post('/addtowishlist', fetchUser, async(req,res)=>{
//     try {
//         let userData = await Users.findOne({_id:req.user.id});
//         if(!userData.wishlistData){
//             userData.wishlistData = [];
//         }
        
//         // Check if product already exists
//         const exists = userData.wishlistData.find(item => item.id === req.body.itemId);
//         if(!exists){
//             userData.wishlistData.push({
//                 id: req.body.itemId,
//                 name: req.body.name,
//                 image: req.body.image,
//                 description: req.body.description,
//                 old_price: req.body.old_price,
//                 new_price: req.body.new_price
//             });
//             await Users.findOneAndUpdate({_id:req.user.id},{wishlistData:userData.wishlistData});
//             res.json({success:true, message:"Added to wishlist"});
//         } else {
//             res.json({success:false, message:"Already in wishlist"});
//         }
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })

// // ENDPOINT FOR REMOVE FROM WISHLIST
// app.post('/removefromwishlist', fetchUser, async(req,res)=>{
//     try {
//         let userData = await Users.findOne({_id:req.user.id});
//         if(userData.wishlistData){
//             userData.wishlistData = userData.wishlistData.filter(item => item.id !== req.body.itemId);
//             await Users.findOneAndUpdate({_id:req.user.id},{wishlistData:userData.wishlistData});
//             res.json({success:true, message:"Removed from wishlist"});
//         }
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })

// // ENDPOINT TO GET WISHLIST
// app.post('/getwishlist', fetchUser, async(req,res)=>{
//     try {
//         let userData = await Users.findOne({_id:req.user.id});
//         res.json(userData.wishlistData || []);
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })




// // ENDPOINT TO GET USER DETAILS
// app.post('/getuserdetails', fetchUser, async(req,res)=>{
//     try {
//         let user = await Users.findOne({_id: req.user.id});
//         res.json({
//             success: true,
//             user: {
//                 username: user.username,
//                 email: user.email,
//                 date: user.date
//             }
//         });
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })

// // ENDPOINT TO UPDATE USER PROFILE
// app.post('/updateprofile', fetchUser, async(req,res)=>{
//     try {
//         const {username, email, currentPassword, newPassword} = req.body;
//         let user = await Users.findOne({_id: req.user.id});
        
//         // Verify current password if changing password
//         if(newPassword && currentPassword !== user.password){
//             return res.json({success:false, error:"Current password is incorrect"});
//         }

//         // Update fields
//         const updateData = {
//             username: username || user.username,
//             email: email || user.email,
//         };

//         if(newPassword){
//             updateData.password = newPassword;
//         }

//         await Users.findOneAndUpdate({_id: req.user.id}, updateData);
//         res.json({success:true, message:"Profile updated successfully"});
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })



// // app.post('/placeorder', fetchUser, async(req,res)=>{
// //     try {
// //         const userId = req.user.id;
// //         const { paymentMethod } = req.body; // Get payment method from request

// //         // Get user's cart
// //         const userData = await Users.findOne({_id:userId});
// //         const cartData = userData.cartData;

// //         // Calculate total and prepare items
// //         let totalAmount = 0;
// //         const items = [];

// //         for(const itemId in cartData){
// //             if(cartData[itemId] > 0){
// //                 const product = await Product.findById(itemId);
// //                 if(product){
// //                     totalAmount += product.new_price * cartData[itemId];
// //                     items.push({
// //                         productId: itemId,
// //                         name: product.name,
// //                         image: product.image,
// //                         price: product.new_price,
// //                         quantity: cartData[itemId]
// //                     });
// //                 }
// //             }
// //         }

// //         // Create order with payment info
// //         const order = new Order({
// //             userId: userId,
// //             items: items,
// //             totalAmount: totalAmount,
// //             status: 'Pending',
// //             paymentMethod: paymentMethod || 'cod', // Default to COD
// //             paymentStatus: paymentMethod === 'cod' ? 'Pending' : 'Completed',
// //         });

// //         await order.save();

// //         // Clear user's cart
// //         await Users.findOneAndUpdate({_id:userId}, {cartData:{}});

// //         res.json({
// //             success: true,
// //             message: 'Order placed successfully',
// //             orderId: order._id
// //         });
// //     } catch (error) {
// //         console.log(error);
// //         res.status(500).json({success:false, error:error.message});
// //     }
// // })



// app.post('/placeorder', fetchUser, async(req,res)=>{
//     try {
//         const userId = req.user.id;
//         const { paymentMethod } = req.body;

//         // Get user's cart
//         const userData = await Users.findOne({_id:userId});
//         const cartData = userData.cartData;

//         // Calculate total and prepare items
//         let totalAmount = 0;
//         const items = [];

//         // ✅ FIX: Properly fetch products by id field, not _id
//         for(const itemId in cartData){
//             if(cartData[itemId] > 0){
//                 // Use findOne with id field (not _id)
//                 const product = await Product.findOne({id: parseInt(itemId)});
                
//                 if(product){
//                     totalAmount += product.new_price * cartData[itemId];
//                     items.push({
//                         productId: product.id,
//                         name: product.name,
//                         image: product.image, // ✅ Image properly stored
//                         price: product.new_price,
//                         quantity: cartData[itemId]
//                     });
//                 }
//             }
//         }

//         // Create order with payment info
//         const order = new Order({
//             userId: userId,
//             items: items,
//             totalAmount: totalAmount,
//             status: 'Pending',
//             paymentMethod: paymentMethod || 'cod',
//             paymentStatus: paymentMethod === 'cod' ? 'Pending' : 'Completed',
//         });

//         await order.save();

//         // Clear user's cart
//         await Users.findOneAndUpdate({_id:userId}, {cartData:{}});

//         res.json({
//             success: true,
//             message: 'Order placed successfully',
//             orderId: order._id
//         });
//     } catch (error) {
//         console.log(error);
//         res.status(500).json({success:false, error:error.message});
//     }
// })



// // ENDPOINT TO GET ALL ORDERS (ADMIN)
// app.get('/allorders', async(req,res)=>{
//     try {
//         const orders = await Order.find({}).sort({date: -1});
        
//         // Get user details for each order
//         const ordersWithUsers = await Promise.all(
//             orders.map(async (order) => {
//                 const user = await Users.findOne({_id: order.userId});
//                 return {
//                     ...order._doc,
//                     userDetails: {
//                         username: user?.username || 'Unknown',
//                         email: user?.email || 'Unknown'
//                     }
//                 };
//             })
//         );
        
//         res.json(ordersWithUsers);
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })

// // ENDPOINT TO UPDATE ORDER STATUS (ADMIN)
// app.post('/updateorderstatus', async(req,res)=>{
//     try {
//         const {orderId, status} = req.body;
//         await Order.findByIdAndUpdate(orderId, {status: status});
//         res.json({success:true, message:"Order status updated"});
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })

// // ENDPOINT TO GET ORDER STATISTICS (ADMIN)
// app.get('/orderstats', async(req,res)=>{
//     try {
//         const totalOrders = await Order.countDocuments();
//         const pendingOrders = await Order.countDocuments({status: 'Pending'});
//         const confirmedOrders = await Order.countDocuments({status: 'Confirmed'});
//         const deliveredOrders = await Order.countDocuments({status: 'Delivered'});
        
//         // Calculate total revenue
//         const orders = await Order.find({});
//         const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
        
//         res.json({
//             totalOrders,
//             pendingOrders,
//             confirmedOrders,
//             deliveredOrders,
//             totalRevenue
//         });
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })


// // PORT CREATION
// // app.listen(port, (error)=>{
// //     if(!error){
// //         console.log("Server Is Running On Port", +port)
// //     }
// //     else{
// //         console.log("Error", +error)
// //     }
// // })

// const server = app.listen(port, () => {
//     console.log("Server is running on port", port);
// });

// // FORCE EXIT on PORT ERROR
// server.on('error', (err) => {
//     if (err.code === 'EADDRINUSE') {
//         console.error(`❌ Port ${port} is already in use. Please free this port.`);
//     } else {
//         console.error("❌ Server Error:", err);
//     }
//     process.exit(1); // FORCE EXIT
// });










// const port = 4030;
// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const multer = require("multer");
// const jwt = require("jsonwebtoken");
// const path = require("path");
// const cors = require("cors");


// app.use(express.json());
// app.use(cors());


// // CONNECTING BACKEND TO DATABASE
// mongoose.connect("mongodb+srv://dhruvsharma66672_db_user:dhruv123@cluster0.gp1hztm.mongodb.net/e-commerce11")
// .then(()=>console.log("Database Is Connected"))


// // API CREATION
// app.get('/',(req,res)=>{
//     res.send("Express Is Running");
// })

// // IMAGE STORAGE ENGINE
// const storage = multer.diskStorage({
//     destination:'./upload/images',
//     filename:(req,file,cb)=>{
//         return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
//     }
// })

// const upload = multer({storage});

// // ENDPOINT TO UPLOAD IMAGE
// app.use('/images', express.static('upload/images'));
// app.post('/upload',upload.single('product'),async(req,res)=>{
//     res.json({
//         success:true,
//         image_url:`http://localhost:${port}/images/${req.file.filename}`
//     })
// })


// // PRODUCT SCHEMA
// const Product = mongoose.model('Product',{
//     id:{
//         type:Number,
//         required:true,
//     },
//     name:{
//         type:String,
//         required:true,
//     },
//     image:{
//         type:String,
//         required:true,
//     },
//     description:{
//         type:String,
//         required:true,
//     },
//     old_price:{
//         type:Number,
//         required:true,
//     },
//     new_price:{
//         type:Number,
//         required:true,
//     },
//     category:{
//         type:String,
//         required:true,
//     },
//     date:{
//         type:Date,
//         default:Date.now,
//     },
//     available:{
//         type:Boolean,
//         default:true,
//     },
// })


// // ENDPOINT FOR ADD PRODUCT
// app.post('/addproduct', async(req,res)=>{
//     let products = await Product.find({});
//     let id;
//     if(products.length>0){
//         let last_product_array = products.slice(-1);
//         let last_product = last_product_array[0];
//         id = last_product.id + 1;
//     }
//     else{
//         id = 2;
//     }

//     const product = new Product({
//         id:id,
//         name:req.body.name,
//         image:req.body.image,
//         description:req.body.description,
//         old_price:req.body.old_price,
//         new_price:req.body.new_price,
//         category:req.body.category,
//     });

//     console.log(product);
//     await product.save();
//     console.log("Product Saved To Database");
//     res.json({
//         success:true,
//         name:req.body.name,
//     });
// })


// // ENDPOINT FOR REMOVE PRODUCT
// app.post('/removeproduct', async(req,res)=>{
//     let product = await Product.findOneAndDelete({id:req.body.id});
//     console.log("Product Removed From Database");
//     res.json({
//         success:true,
//     });
// })


// // ENDPOINT TO SHOW PRODUCTS
// app.get("/allproducts", async(req,res)=>{
//     const products = await Product.find({});
//     res.send(products);
// })


// // ENDPOINT FOR POPULAR IN WOMENS PRODUCTS
// app.get('/popularwomens', async(req,res)=>{
//     let products = await Product.find({category:"womens"});
//     let popular_in_womens = products.slice(1).slice(-8);
//     res.send(popular_in_womens);
// })

// // ENDPOINT FOR NEW ARRIVALS
// app.get('/newarrivals', async(req,res)=>{
//     let products = await Product.find({});
//     let new_arrivals = products.slice(0,8);
//     res.send(new_arrivals);
// })


// // USERS SCHEMA
// const Users = mongoose.model('Users',{
//     username:{
//         type:String,
//         required:true,
//     },
//     email:{
//         type:String,
//         unique:true,
//     },
//     password:{
//         type:String,
//         required:true,
//     },
//     date:{
//         type:Date,
//         default:Date.now,
//     },
//     cartData:{
//         type:Object,
//     },
//     wishlistData:{
//         type:Array,
//         default:[]
//     }
// })


// // ENDPOINT FOR SIGNUP
// app.post("/signup", async(req,res)=>{
//     const check = await Users.findOne({email:req.body.email});
//     if(check){
//         res.status(401).json({success:false});
//     }

//     let cart = {};
//     for (i = 0; i <= 400 ; i++){
//         cart[i] = 0;
//     }

//     const user = new Users({
//         username:req.body.username,
//         email:req.body.email,
//         password:req.body.password,
//         cartData:cart,
//     });
//     await user.save();

//     const data = {
//         user:{
//             id:user.id
//         }
//     }

//     const token = jwt.sign(data,"secret_ecom");
//     res.json({success:true,token})
    
// })


// // ENDPOINT FOR LOGIN
// app.post('/login', async(req,res)=>{
//     let user = await Users.findOne({email:req.body.email});
//     if(user){
//         let passCompare = req.body.password === user.password;
//         if(passCompare){
//           const data = {
//             user:{
//                 id:user.id
//             }
//           }

//           const token = jwt.sign(data,"secret_ecom");
//           res.json({success:true,token})    
//         }
//         else{
//             res.json({success:false,error:"Wrong Password"})
//         }
//     }
//     else {
//         res.json({success:false,error:"Wrong Email"})
//     }
// })


// // ✅ FIXED ORDER SCHEMA
// const Order = mongoose.model('Order',{
//     userId:{
//         type:String,
//         required:true,
//     },
//     items:{
//         type:Array,
//         required:true,
//     },
//     totalAmount:{
//         type:Number,
//         required:true,
//     },
//     status:{
//         type:String,
//         default:'Pending',
//     },
//     paymentMethod:{
//         type:String,
//         enum:['cod', 'online'],
//         default:'cod',
//         required:true,
//     },
//     paymentStatus:{
//         type:String,
//         enum:['Pending', 'Completed', 'Failed'],
//         default:'Pending',
//     },
//     date:{
//         type:Date,
//         default:Date.now,
//     },
// })


// // MIDDLEWARE
// const fetchUser = async(req,res,next)=>{
//     const token = req.header('auth-token');
//     if(!token){
//         res.status(401).send({success:false,error:"Please Authenticate Using Valid Token.."})
//     }
//     else{
//         try {
//             const data = jwt.verify(token,"secret_ecom");
//             req.user = data.user;
//             next();
//         } catch (error) {
//             res.status(401).send({error:"Please Authenticate Using Valid Token..."})
//         }
//     }
// }


// // ENDPOINT FOR ADD TO CART
// app.post('/addtocart',fetchUser, async(req,res)=>{
//     let userData = await Users.findOne({_id:req.user.id});
//     userData.cartData[req.body.itemId] += 1;
//     await Users.findOneAndUpdate({_id:req.user.id},{cartData:userData.cartData});
//     res.json("added")
// })

// // ENDPOINT FOR Remove From CART
// app.post('/removefromcart',fetchUser, async(req,res)=>{
//     let userData = await Users.findOne({_id:req.user.id});
//     if(userData.cartData[req.body.itemId]>0){
//         userData.cartData[req.body.itemId] -= 1;
//         await Users.findOneAndUpdate({_id:req.user.id},{cartData:userData.cartData});
//         res.json("Removed")
//     }
// })

// // ENDPOINT TO GET CART DATA
// app.post('/getcart',fetchUser,async(req,res)=>{
//     console.log("Get Cart");
//     let userData = await Users.findOne({_id:req.user.id})
//     res.json(userData.cartData);
// })


// // ENDPOINT TO GET ALL USERS
// app.get('/allusers',async(req,res)=>{
//     const users = await Users.find({});
//     res.json(users);
// })


// // ✅ FIXED PLACE ORDER ENDPOINT
// app.post('/placeorder', fetchUser, async(req,res)=>{
//     try {
//         const userId = req.user.id;
//         const { paymentMethod } = req.body;

//         // Get user's cart
//         const userData = await Users.findOne({_id:userId});
//         const cartData = userData.cartData;

//         console.log('📦 Cart Data:', cartData); // Debug log

//         // Calculate total and prepare items
//         let totalAmount = 0;
//         const items = [];

//         // ✅ FIX: Properly fetch products by id field
//         for(const itemId in cartData){
//             if(cartData[itemId] > 0){
//                 // Use findOne with id field (not _id)
//                 const product = await Product.findOne({id: parseInt(itemId)});
                
//                 console.log(`🔍 Finding product with id ${itemId}:`, product); // Debug log
                
//                 if(product){
//                     totalAmount += product.new_price * cartData[itemId];
//                     items.push({
//                         productId: product.id,
//                         name: product.name,
//                         image: product.image, // ✅ Image properly stored
//                         price: product.new_price,
//                         quantity: cartData[itemId]
//                     });
//                 } else {
//                     console.log(`⚠️ Product with id ${itemId} not found in database`);
//                 }
//             }
//         }

//         // Check if cart is empty
//         if(items.length === 0) {
//             console.log('❌ No items found in cart');
//             return res.json({
//                 success: false,
//                 error: 'Cart is empty or products not found'
//             });
//         }

//         console.log('✅ Order items prepared:', items); // Debug log

//         // Create order with payment info
//         const order = new Order({
//             userId: userId,
//             items: items,
//             totalAmount: totalAmount,
//             status: 'Pending',
//             paymentMethod: paymentMethod || 'cod',
//             paymentStatus: paymentMethod === 'cod' ? 'Pending' : 'Completed',
//         });

//         await order.save();
//         console.log('✅ Order saved:', order._id);

//         // Clear user's cart
//         await Users.findOneAndUpdate({_id:userId}, {cartData:{}});

//         res.json({
//             success: true,
//             message: 'Order placed successfully',
//             orderId: order._id
//         });
//     } catch (error) {
//         console.error('❌ Order placement error:', error);
//         res.status(500).json({success:false, error:error.message});
//     }
// })


// // ENDPOINT TO GET USER ORDERS
// app.post('/myorders', fetchUser, async(req,res)=>{
//     try {
//         const orders = await Order.find({userId: req.user.id}).sort({date: -1});
//         console.log('📋 Fetched orders for user:', req.user.id, orders.length);
//         res.json(orders);
//     } catch (error) {
//         console.error('❌ Error fetching orders:', error);
//         res.status(500).json({success:false, error:error.message});
//     }
// })


// // ENDPOINT FOR ADD TO WISHLIST
// app.post('/addtowishlist', fetchUser, async(req,res)=>{
//     try {
//         let userData = await Users.findOne({_id:req.user.id});
//         if(!userData.wishlistData){
//             userData.wishlistData = [];
//         }
        
//         // Check if product already exists
//         const exists = userData.wishlistData.find(item => item.id === req.body.itemId);
//         if(!exists){
//             userData.wishlistData.push({
//                 id: req.body.itemId,
//                 name: req.body.name,
//                 image: req.body.image,
//                 description: req.body.description,
//                 old_price: req.body.old_price,
//                 new_price: req.body.new_price
//             });
//             await Users.findOneAndUpdate({_id:req.user.id},{wishlistData:userData.wishlistData});
//             res.json({success:true, message:"Added to wishlist"});
//         } else {
//             res.json({success:false, message:"Already in wishlist"});
//         }
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })

// // ENDPOINT FOR REMOVE FROM WISHLIST
// app.post('/removefromwishlist', fetchUser, async(req,res)=>{
//     try {
//         let userData = await Users.findOne({_id:req.user.id});
//         if(userData.wishlistData){
//             userData.wishlistData = userData.wishlistData.filter(item => item.id !== req.body.itemId);
//             await Users.findOneAndUpdate({_id:req.user.id},{wishlistData:userData.wishlistData});
//             res.json({success:true, message:"Removed from wishlist"});
//         }
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })

// // ENDPOINT TO GET WISHLIST
// app.post('/getwishlist', fetchUser, async(req,res)=>{
//     try {
//         let userData = await Users.findOne({_id:req.user.id});
//         res.json(userData.wishlistData || []);
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })


// // ENDPOINT TO GET USER DETAILS
// app.post('/getuserdetails', fetchUser, async(req,res)=>{
//     try {
//         let user = await Users.findOne({_id: req.user.id});
//         res.json({
//             success: true,
//             user: {
//                 username: user.username,
//                 email: user.email,
//                 date: user.date
//             }
//         });
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })

// // ENDPOINT TO UPDATE USER PROFILE
// app.post('/updateprofile', fetchUser, async(req,res)=>{
//     try {
//         const {username, email, currentPassword, newPassword} = req.body;
//         let user = await Users.findOne({_id: req.user.id});
        
//         // Verify current password if changing password
//         if(newPassword && currentPassword !== user.password){
//             return res.json({success:false, error:"Current password is incorrect"});
//         }

//         // Update fields
//         const updateData = {
//             username: username || user.username,
//             email: email || user.email,
//         };

//         if(newPassword){
//             updateData.password = newPassword;
//         }

//         await Users.findOneAndUpdate({_id: req.user.id}, updateData);
//         res.json({success:true, message:"Profile updated successfully"});
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })


// // ✅ FIXED ENDPOINT TO GET ALL ORDERS (ADMIN)
// app.get('/allorders', async(req,res)=>{
//     try {
//         const orders = await Order.find({}).sort({date: -1});
        
//         // Get user details for each order
//         const ordersWithUsers = await Promise.all(
//             orders.map(async (order) => {
//                 const user = await Users.findOne({_id: order.userId});
//                 return {
//                     ...order._doc,
//                     userDetails: {
//                         _id: user?._id,
//                         username: user?.username || 'Unknown',
//                         email: user?.email || 'Unknown'
//                     }
//                 };
//             })
//         );
        
//         console.log('📊 Admin: Fetched all orders:', ordersWithUsers.length);
//         res.json(ordersWithUsers);
//     } catch (error) {
//         console.error('❌ Error fetching all orders:', error);
//         res.status(500).json({success:false, error:error.message});
//     }
// })

// // ENDPOINT TO UPDATE ORDER STATUS (ADMIN)
// app.post('/updateorderstatus', async(req,res)=>{
//     try {
//         const {orderId, status} = req.body;
//         await Order.findByIdAndUpdate(orderId, {status: status});
//         console.log('✅ Order status updated:', orderId, status);
//         res.json({success:true, message:"Order status updated"});
//     } catch (error) {
//         console.error('❌ Error updating order status:', error);
//         res.status(500).json({success:false, error:error.message});
//     }
// })

// // ENDPOINT TO GET ORDER STATISTICS (ADMIN)
// app.get('/orderstats', async(req,res)=>{
//     try {
//         const totalOrders = await Order.countDocuments();
//         const pendingOrders = await Order.countDocuments({status: 'Pending'});
//         const confirmedOrders = await Order.countDocuments({status: 'Confirmed'});
//         const deliveredOrders = await Order.countDocuments({status: 'Delivered'});
        
//         // Calculate total revenue
//         const orders = await Order.find({});
//         const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
        
//         res.json({
//             totalOrders,
//             pendingOrders,
//             confirmedOrders,
//             deliveredOrders,
//             totalRevenue
//         });
//     } catch (error) {
//         res.status(500).json({success:false, error:error.message});
//     }
// })


// // ✅ PORT CREATION WITH ERROR HANDLING
// const server = app.listen(port, () => {
//     console.log("✅ Server is running on port", port);
// });

// // FORCE EXIT on PORT ERROR
// server.on('error', (err) => {
//     if (err.code === 'EADDRINUSE') {
//         console.error(`❌ Port ${port} is already in use. Please free this port.`);
//     } else {
//         console.error("❌ Server Error:", err);
//     }
//     process.exit(1); // FORCE EXIT
// });







const port = 4030;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const multer = require("multer");
const jwt = require("jsonwebtoken");
const path = require("path");
const cors = require("cors");

app.use(express.json());
app.use(cors());

// ============= DATABASE CONNECTION =============
mongoose.connect("mongodb+srv://dhruvsharma66672_db_user:dhruv123@cluster0.gp1hztm.mongodb.net/e-commerce11")
    .then(() => console.log("✅ Database Connected"))
    .catch(err => console.error("❌ Database Connection Error:", err));

// ============= API CREATION =============
app.get('/', (req, res) => {
    res.send("✅ Express Server Is Running");
})

// ============= IMAGE STORAGE ENGINE =============
const storage = multer.diskStorage({
    destination: './upload/images',
    filename: (req, file, cb) => {
        return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
    }
})

const upload = multer({ storage });

// ============= ENDPOINT TO UPLOAD IMAGE =============
app.use('/images', express.static('upload/images'));
app.post('/upload', upload.single('product'), async (req, res) => {
    res.json({
        success: true,
        image_url: `http://localhost:${port}/images/${req.file.filename}`
    })
})

// ============= PRODUCT SCHEMA =============
const Product = mongoose.model('Product', {
    id: { type: Number, required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    description: { type: String, required: true },
    old_price: { type: Number, required: true },
    new_price: { type: Number, required: true },
    category: { type: String, required: true },
    date: { type: Date, default: Date.now },
    available: { type: Boolean, default: true },
})

// ============= ENDPOINT FOR ADD PRODUCT =============
app.post('/addproduct', async (req, res) => {
    let products = await Product.find({});
    let id;
    if (products.length > 0) {
        let last_product = products.slice(-1)[0];
        id = last_product.id + 1;
    } else {
        id = 2;
    }

    const product = new Product({
        id: id,
        name: req.body.name,
        image: req.body.image,
        description: req.body.description,
        old_price: req.body.old_price,
        new_price: req.body.new_price,
        category: req.body.category,
    });

    await product.save();
    console.log("✅ Product Saved:", product.name);
    res.json({ success: true, name: req.body.name });
})

// ============= ENDPOINT FOR REMOVE PRODUCT =============
app.post('/removeproduct', async (req, res) => {
    await Product.findOneAndDelete({ id: req.body.id });
    console.log("✅ Product Removed");
    res.json({ success: true });
})

// ============= ENDPOINT TO SHOW ALL PRODUCTS =============
app.get("/allproducts", async (req, res) => {
    const products = await Product.find({});
    res.send(products);
})

// ============= ENDPOINT FOR POPULAR IN WOMENS =============
app.get('/popularwomens', async (req, res) => {
    let products = await Product.find({ category: "womens" });
    let popular_in_womens = products.slice(1).slice(-8);
    res.send(popular_in_womens);
})

// ============= ENDPOINT FOR NEW ARRIVALS =============
app.get('/newarrivals', async (req, res) => {
    let products = await Product.find({});
    let new_arrivals = products.slice(0, 8);
    res.send(new_arrivals);
})

// ============= USERS SCHEMA =============
const Users = mongoose.model('Users', {
    username: { type: String, required: true },
    email: { type: String, unique: true },
    password: { type: String, required: true },
    date: { type: Date, default: Date.now },
    cartData: { type: Object },
    wishlistData: { type: Array, default: [] }
})

// ============= ENDPOINT FOR SIGNUP =============
app.post("/signup", async (req, res) => {
    const check = await Users.findOne({ email: req.body.email });
    if (check) {
        return res.status(401).json({ success: false, error: "Email already exists" });
    }

    let cart = {};
    for (let i = 0; i <= 400; i++) {
        cart[i] = 0;
    }

    const user = new Users({
        username: req.body.username,
        email: req.body.email,
        password: req.body.password,
        cartData: cart,
    });
    await user.save();

    const data = { user: { id: user.id } }
    const token = jwt.sign(data, "secret_ecom");
    res.json({ success: true, token })
})

// ============= ENDPOINT FOR LOGIN =============
app.post('/login', async (req, res) => {
    let user = await Users.findOne({ email: req.body.email });
    if (user) {
        let passCompare = req.body.password === user.password;
        if (passCompare) {
            const data = { user: { id: user.id } }
            const token = jwt.sign(data, "secret_ecom");
            res.json({ success: true, token })
        } else {
            res.json({ success: false, error: "Wrong Password" })
        }
    } else {
        res.json({ success: false, error: "Wrong Email" })
    }
})

// ============= ORDER SCHEMA =============
const Order = mongoose.model('Order', {
    userId: { type: String, required: true },
    items: { type: Array, required: true },
    totalAmount: { type: Number, required: true },
    status: { type: String, default: 'Pending' },
    paymentMethod: { type: String, enum: ['cod', 'online'], default: 'cod', required: true },
    paymentStatus: { type: String, enum: ['Pending', 'Completed', 'Failed'], default: 'Pending' },
    date: { type: Date, default: Date.now },
})

// ============= MIDDLEWARE =============
const fetchUser = async (req, res, next) => {
    const token = req.header('auth-token');
    if (!token) {
        return res.status(401).send({ success: false, error: "Please Authenticate Using Valid Token" })
    }
    try {
        const data = jwt.verify(token, "secret_ecom");
        req.user = data.user;
        next();
    } catch (error) {
        res.status(401).send({ error: "Please Authenticate Using Valid Token" })
    }
}

// ============= ENDPOINT FOR ADD TO CART =============
app.post('/addtocart', fetchUser, async (req, res) => {
    let userData = await Users.findOne({ _id: req.user.id });
    userData.cartData[req.body.itemId] = (userData.cartData[req.body.itemId] || 0) + 1;
    await Users.findOneAndUpdate({ _id: req.user.id }, { cartData: userData.cartData });
    res.json({ success: true, message: "Added to cart" })
})

// ============= ENDPOINT FOR REMOVE FROM CART =============
app.post('/removefromcart', fetchUser, async (req, res) => {
    let userData = await Users.findOne({ _id: req.user.id });
    if (userData.cartData[req.body.itemId] > 0) {
        userData.cartData[req.body.itemId] -= 1;
        await Users.findOneAndUpdate({ _id: req.user.id }, { cartData: userData.cartData });
        res.json({ success: true, message: "Removed from cart" })
    }
})

// ============= ENDPOINT TO GET CART DATA =============
app.post('/getcart', fetchUser, async (req, res) => {
    let userData = await Users.findOne({ _id: req.user.id })
    res.json(userData.cartData);
})

// ============= ENDPOINT TO GET ALL USERS =============
app.get('/allusers', async (req, res) => {
    const users = await Users.find({});
    res.json(users);
})

// ============= ✅ FIXED PLACE ORDER ENDPOINT =============
app.post('/placeorder', fetchUser, async (req, res) => {
    try {
        const userId = req.user.id;
        const { paymentMethod } = req.body;

        console.log('📦 Processing order for user:', userId);

        // Get user's cart
        const userData = await Users.findOne({ _id: userId });
        const cartData = userData.cartData;

        console.log('🛒 Cart Data:', cartData);

        // Calculate total and prepare items
        let totalAmount = 0;
        const items = [];

        // ✅ FIX: Properly iterate through cart and fetch products
        for (const itemId in cartData) {
            const quantity = cartData[itemId];
            
            if (quantity > 0) {
                // Convert itemId to number and find product by id field
                const product = await Product.findOne({ id: parseInt(itemId) });

                if (product) {
                    console.log(`✅ Found product: ${product.name} (id: ${product.id})`);
                    
                    totalAmount += product.new_price * quantity;
                    items.push({
                        productId: product.id,
                        name: product.name,
                        image: product.image,
                        price: product.new_price,
                        quantity: quantity
                    });
                } else {
                    console.log(`⚠️ Product with id ${itemId} not found`);
                }
            }
        }

        // Check if cart is empty
        if (items.length === 0) {
            console.log('❌ No valid items in cart');
            return res.json({
                success: false,
                error: 'Cart is empty or products not found'
            });
        }

        console.log('✅ Order items prepared:', items.length, 'items');
        console.log('💰 Total amount:', totalAmount);

        // Create order
        const order = new Order({
            userId: userId,
            items: items,
            totalAmount: totalAmount,
            status: 'Pending',
            paymentMethod: paymentMethod || 'cod',
            paymentStatus: paymentMethod === 'cod' ? 'Pending' : 'Completed',
        });

        await order.save();
        console.log('✅ Order saved with ID:', order._id);

        // Clear user's cart
        let emptyCart = {};
        for (let i = 0; i <= 400; i++) {
            emptyCart[i] = 0;
        }
        await Users.findOneAndUpdate({ _id: userId }, { cartData: emptyCart });
        console.log('✅ Cart cleared');

        res.json({
            success: true,
            message: 'Order placed successfully',
            orderId: order._id
        });
    } catch (error) {
        console.error('❌ Order placement error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
})

// ============= ENDPOINT TO GET USER ORDERS =============
app.post('/myorders', fetchUser, async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.user.id }).sort({ date: -1 });
        console.log('📋 Fetched', orders.length, 'orders for user:', req.user.id);
        res.json(orders);
    } catch (error) {
        console.error('❌ Error fetching orders:', error);
        res.status(500).json({ success: false, error: error.message });
    }
})

// ============= WISHLIST ENDPOINTS =============
app.post('/addtowishlist', fetchUser, async (req, res) => {
    try {
        let userData = await Users.findOne({ _id: req.user.id });
        if (!userData.wishlistData) {
            userData.wishlistData = [];
        }

        const exists = userData.wishlistData.find(item => item.id === req.body.itemId);
        if (!exists) {
            userData.wishlistData.push({
                id: req.body.itemId,
                name: req.body.name,
                image: req.body.image,
                description: req.body.description,
                old_price: req.body.old_price,
                new_price: req.body.new_price
            });
            await Users.findOneAndUpdate({ _id: req.user.id }, { wishlistData: userData.wishlistData });
            res.json({ success: true, message: "Added to wishlist" });
        } else {
            res.json({ success: false, message: "Already in wishlist" });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
})

app.post('/removefromwishlist', fetchUser, async (req, res) => {
    try {
        let userData = await Users.findOne({ _id: req.user.id });
        if (userData.wishlistData) {
            userData.wishlistData = userData.wishlistData.filter(item => item.id !== req.body.itemId);
            await Users.findOneAndUpdate({ _id: req.user.id }, { wishlistData: userData.wishlistData });
            res.json({ success: true, message: "Removed from wishlist" });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
})

app.post('/getwishlist', fetchUser, async (req, res) => {
    try {
        let userData = await Users.findOne({ _id: req.user.id });
        res.json(userData.wishlistData || []);
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
})

// ============= USER PROFILE ENDPOINTS =============
app.post('/getuserdetails', fetchUser, async (req, res) => {
    try {
        let user = await Users.findOne({ _id: req.user.id });
        res.json({
            success: true,
            user: {
                username: user.username,
                email: user.email,
                date: user.date
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
})

app.post('/updateprofile', fetchUser, async (req, res) => {
    try {
        const { username, email, currentPassword, newPassword } = req.body;
        let user = await Users.findOne({ _id: req.user.id });

        if (newPassword && currentPassword !== user.password) {
            return res.json({ success: false, error: "Current password is incorrect" });
        }

        const updateData = {
            username: username || user.username,
            email: email || user.email,
        };

        if (newPassword) {
            updateData.password = newPassword;
        }

        await Users.findOneAndUpdate({ _id: req.user.id }, updateData);
        res.json({ success: true, message: "Profile updated successfully" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
})

// ============= ADMIN ENDPOINTS =============
app.get('/allorders', async (req, res) => {
    try {
        const orders = await Order.find({}).sort({ date: -1 });

        const ordersWithUsers = await Promise.all(
            orders.map(async (order) => {
                const user = await Users.findOne({ _id: order.userId });
                return {
                    ...order._doc,
                    userDetails: {
                        _id: user?._id,
                        username: user?.username || 'Unknown',
                        email: user?.email || 'Unknown'
                    }
                };
            })
        );

        res.json(ordersWithUsers);
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
})

app.post('/updateorderstatus', async (req, res) => {
    try {
        const { orderId, status } = req.body;
        await Order.findByIdAndUpdate(orderId, { status: status });
        res.json({ success: true, message: "Order status updated" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
})

app.get('/orderstats', async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments();
        const pendingOrders = await Order.countDocuments({ status: 'Pending' });
        const confirmedOrders = await Order.countDocuments({ status: 'Confirmed' });
        const deliveredOrders = await Order.countDocuments({ status: 'Delivered' });

        const orders = await Order.find({});
        const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

        res.json({
            totalOrders,
            pendingOrders,
            confirmedOrders,
            deliveredOrders,
            totalRevenue
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
})










// ✅ CONTACT MESSAGE SCHEMA (Add after Order schema)
const ContactMessage = mongoose.model('ContactMessage', {
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: { type: String, default: 'Pending', enum: ['Pending', 'Read', 'Replied'] },
    date: { type: Date, default: Date.now },
})

// ✅ ENDPOINT FOR SUBMIT CONTACT FORM (Add with other endpoints)
app.post('/contact', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Validation
        if (!name || !email || !subject || !message) {
            return res.json({ success: false, error: 'All fields are required' });
        }

        // Create new contact message
        const contactMessage = new ContactMessage({
            name,
            email,
            subject,
            message,
            status: 'Pending'
        });

        await contactMessage.save();
        console.log('✅ Contact message saved:', name, '-', subject);

        res.json({ 
            success: true, 
            message: 'Message sent successfully' 
        });
    } catch (error) {
        console.error('❌ Contact message error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
})

// ✅ ENDPOINT TO GET ALL CONTACT MESSAGES (ADMIN) (Add with other admin endpoints)
app.get('/contactmessages', async (req, res) => {
    try {
        const messages = await ContactMessage.find({}).sort({ date: -1 });
        console.log('📧 Fetched', messages.length, 'contact messages');
        res.json(messages);
    } catch (error) {
        console.error('❌ Error fetching contact messages:', error);
        res.status(500).json({ success: false, error: error.message });
    }
})

// ✅ ENDPOINT TO UPDATE MESSAGE STATUS (ADMIN)
app.post('/updatemessagestatus', async (req, res) => {
    try {
        const { messageId, status } = req.body;
        await ContactMessage.findByIdAndUpdate(messageId, { status: status });
        console.log('✅ Message status updated:', messageId, status);
        res.json({ success: true, message: 'Status updated successfully' });
    } catch (error) {
        console.error('❌ Error updating message status:', error);
        res.status(500).json({ success: false, error: error.message });
    }
})

// ✅ ENDPOINT TO DELETE CONTACT MESSAGE (ADMIN)
app.post('/deletecontactmessage', async (req, res) => {
    try {
        const { messageId } = req.body;
        await ContactMessage.findByIdAndDelete(messageId);
        console.log('✅ Message deleted:', messageId);
        res.json({ success: true, message: 'Message deleted successfully' });
    } catch (error) {
        console.error('❌ Error deleting message:', error);
        res.status(500).json({ success: false, error: error.message });
    }
})

// ✅ ENDPOINT TO GET CONTACT MESSAGES STATS (ADMIN)
app.get('/contactstats', async (req, res) => {
    try {
        const totalMessages = await ContactMessage.countDocuments();
        const pendingMessages = await ContactMessage.countDocuments({ status: 'Pending' });
        const readMessages = await ContactMessage.countDocuments({ status: 'Read' });
        const repliedMessages = await ContactMessage.countDocuments({ status: 'Replied' });

        res.json({
            totalMessages,
            pendingMessages,
            readMessages,
            repliedMessages
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
})




// ============= PORT CREATION WITH ERROR HANDLING =============
const server = app.listen(port, () => {
    console.log("✅ Server is running on port", port);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ Port ${port} is already in use.`);
    } else {
        console.error("❌ Server Error:", err);
    }
    process.exit(1);
});