const express = require('express');
const router = express.Router();  
const { jwtAuthMiddleware } = require('../jwt')

const UserController = require("../Controller/UserController");

router.post("/register", UserController.store);
router.post("/login", UserController.login);
router.get("/getAll", UserController.getAll);
router.put("/update/:id", UserController.updateUser);
router.delete("/delete/:id", UserController.deleteUser);

// Product routes
const ProductController = require("../Controller/ProductController");
const upload = require('../upload');

router.post("/productAdd", jwtAuthMiddleware, upload.single('image'), ProductController.productAdd);
router.get("/getAllProducts", ProductController.getAllProducts); // No auth required for browsing
router.get("/getSingleProduct/:id", ProductController.getSingleProduct); // No auth required for viewing
router.put("/updateProduct/:id", jwtAuthMiddleware, upload.single('image'), ProductController.updateProduct);
router.delete("/deleteProduct/:id", jwtAuthMiddleware, ProductController.deleteProduct);

// Cart routes
const CartController = require("../Controller/CartController");
router.post("/addToCart", jwtAuthMiddleware, CartController.addToCart);
router.get("/getCart", jwtAuthMiddleware, CartController.getCart);
router.delete("/deletedProduct/:id", jwtAuthMiddleware, CartController.removeFromCart);
router.put("/updateCart/:productId", jwtAuthMiddleware, CartController.updateCart);

// Order routes
const OrderController = require("../Controller/OrderController");
router.post("/createOrder", jwtAuthMiddleware, OrderController.createOrder);
router.get("/getUserOrders", jwtAuthMiddleware, OrderController.getUserOrders);
router.get("/getAllOrders", jwtAuthMiddleware, OrderController.getAllOrders);
router.put("/updateOrderStatus/:orderId", jwtAuthMiddleware, OrderController.updateOrderStatus);
router.get("/getOrder/:orderId", jwtAuthMiddleware, OrderController.getOrder);

// Admin routes
const AdminController = require("../Controller/AdminController");

// Dashboard and analytics
router.get("/admin/dashboard", jwtAuthMiddleware, AdminController.getDashboardStats);
router.get("/admin/analytics", jwtAuthMiddleware, AdminController.getOrderAnalytics);

// User management
router.get("/admin/users", jwtAuthMiddleware, AdminController.getAllUsers);
router.put("/admin/users/:userId/role", jwtAuthMiddleware, AdminController.updateUserRole);
router.delete("/admin/users/:userId", jwtAuthMiddleware, AdminController.deleteUser);

// Product management (admin)
router.get("/admin/products", jwtAuthMiddleware, AdminController.getAllProductsForAdmin);
router.post("/admin/products", jwtAuthMiddleware, upload.single('image'), AdminController.addProduct);
router.put("/admin/products/:productId", jwtAuthMiddleware, upload.single('image'), AdminController.updateProduct);
router.delete("/admin/products/:productId", jwtAuthMiddleware, AdminController.deleteProduct);

module.exports = router;
