const { UserSchema } = require("../Models/UserSchema");
const { ProductModel } = require("../Models/ProductSchema");
const { CartUser } = require("../Models/CartSchema");

// Get admin dashboard statistics
exports.getDashboardStats = async (req, res) => {
    try {
        const userId = req.user.id;
        
        // Check if user is admin
        const user = await UserSchema.findById(userId);
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin only." });
        }

        // Get total counts
        const totalUsers = await UserSchema.countDocuments();
        const totalProducts = await ProductModel.countDocuments();
        const totalCarts = await CartUser.countDocuments();

        // Calculate total revenue from all carts
        const allCarts = await CartUser.find().populate('items.productId', 'price');
        let totalRevenue = 0;
        
        allCarts.forEach(cart => {
            cart.items.forEach(item => {
                if (item.productId && item.productId.price) {
                    totalRevenue += item.productId.price * item.quantity;
                }
            });
        });

        // Get recent activities
        const recentUsers = await UserSchema.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .select('firstName lastName email createdAt');

        const recentProducts = await ProductModel.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .select('title price description image createdAt');

        res.status(200).json({
            stats: {
                totalUsers,
                totalProducts,
                totalCarts,
                totalRevenue: parseFloat(totalRevenue.toFixed(2))
            },
            recentUsers,
            recentProducts
        });
    } catch (error) {
        console.error("Error getting dashboard stats:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

// Get all users for admin
exports.getAllUsers = async (req, res) => {
    try {
        const userId = req.user.id;
        
        // Check if user is admin
        const user = await UserSchema.findById(userId);
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin only." });
        }

        const users = await UserSchema.find()
            .select('-password')
            .sort({ createdAt: -1 });

        res.status(200).json(users);
    } catch (error) {
        console.error("Error getting all users:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

// Update user role (make admin)
exports.updateUserRole = async (req, res) => {
    try {
        const adminId = req.user.id;
        const { userId } = req.params;
        const { role } = req.body;

        // Check if current user is admin
        const admin = await UserSchema.findById(adminId);
        if (!admin || admin.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin only." });
        }

        // Validate role
        if (!['user', 'admin'].includes(role)) {
            return res.status(400).json({ message: "Invalid role. Must be 'user' or 'admin'" });
        }

        // Update user role
        const updatedUser = await UserSchema.findByIdAndUpdate(
            userId,
            { role },
            { new: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(updatedUser);
    } catch (error) {
        console.error("Error updating user role:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

// Delete user
exports.deleteUser = async (req, res) => {
    try {
        const adminId = req.user.id;
        const { userId } = req.params;

        // Check if current user is admin
        const admin = await UserSchema.findById(adminId);
        if (!admin || admin.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin only." });
        }

        // Prevent admin from deleting themselves
        if (adminId === userId) {
            return res.status(400).json({ message: "Cannot delete your own account" });
        }

        const deletedUser = await UserSchema.findByIdAndDelete(userId);
        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        console.error("Error deleting user:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

// Get all products for admin
exports.getAllProductsForAdmin = async (req, res) => {
    try {
        const userId = req.user.id;
        
        // Check if user is admin
        const user = await UserSchema.findById(userId);
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin only." });
        }

        const products = await ProductModel.find()
            .sort({ createdAt: -1 });

        res.status(200).json(products);
    } catch (error) {
        console.error("Error getting all products:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

// Add new product
exports.addProduct = async (req, res) => {
    try {
        const userId = req.user.id;
        
        // Check if user is admin
        const user = await UserSchema.findById(userId);
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin only." });
        }

        const { title, description, price, category, stock } = req.body;
        const image = req.file ? `/Uploads/${req.file.filename}` : null;

        if (!image) {
            return res.status(400).json({ message: "Product image is required" });
        }

        const newProduct = new ProductModel({
            title,
            description,
            price: parseFloat(price),
            category,
            stock: parseInt(stock) || 100,
            image
        });

        await newProduct.save();
        res.status(201).json(newProduct);
    } catch (error) {
        console.error("Error adding product:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

// Update product
exports.updateProduct = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.params;
        
        // Check if user is admin
        const user = await UserSchema.findById(userId);
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin only." });
        }

        const { title, description, price, category, stock } = req.body;
        const updateData = { title, description, price: parseFloat(price), category, stock: parseInt(stock) };

        // Add image if uploaded
        if (req.file) {
            updateData.image = `/Uploads/${req.file.filename}`;
        }

        const updatedProduct = await ProductModel.findByIdAndUpdate(
            productId,
            updateData,
            { new: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json(updatedProduct);
    } catch (error) {
        console.error("Error updating product:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

// Delete product
exports.deleteProduct = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.params;
        
        // Check if user is admin
        const user = await UserSchema.findById(userId);
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin only." });
        }

        const deletedProduct = await ProductModel.findByIdAndDelete(productId);
        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: "Product deleted successfully" });
    } catch (error) {
        console.error("Error deleting product:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

// Get order analytics
exports.getOrderAnalytics = async (req, res) => {
    try {
        const userId = req.user.id;
        
        // Check if user is admin
        const user = await UserSchema.findById(userId);
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin only." });
        }

        // Get all carts with populated product data
        const allCarts = await CartUser.find()
            .populate('userId', 'firstName lastName email')
            .populate('items.productId', 'title price image')
            .sort({ createdAt: -1 });

        // Calculate analytics
        let totalOrders = allCarts.length;
        let totalRevenue = 0;
        let averageOrderValue = 0;

        allCarts.forEach(cart => {
            let cartTotal = 0;
            cart.items.forEach(item => {
                if (item.productId && item.productId.price) {
                    cartTotal += item.productId.price * item.quantity;
                }
            });
            totalRevenue += cartTotal;
        });

        if (totalOrders > 0) {
            averageOrderValue = totalRevenue / totalOrders;
        }

        // Get top selling products
        const productSales = {};
        allCarts.forEach(cart => {
            cart.items.forEach(item => {
                if (item.productId) {
                    const productId = item.productId._id.toString();
                    if (!productSales[productId]) {
                        productSales[productId] = {
                            product: item.productId,
                            totalSold: 0,
                            revenue: 0
                        };
                    }
                    productSales[productId].totalSold += item.quantity;
                    productSales[productId].revenue += item.productId.price * item.quantity;
                }
            });
        });

        const topProducts = Object.values(productSales)
            .sort((a, b) => b.totalSold - a.totalSold)
            .slice(0, 5);

        res.status(200).json({
            analytics: {
                totalOrders,
                totalRevenue: parseFloat(totalRevenue.toFixed(2)),
                averageOrderValue: parseFloat(averageOrderValue.toFixed(2))
            },
            recentOrders: allCarts.slice(0, 10),
            topProducts
        });
    } catch (error) {
        console.error("Error getting order analytics:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};
