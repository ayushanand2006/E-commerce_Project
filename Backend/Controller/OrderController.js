const { Order } = require('../Models/OrderSchema');
const { CartUser } = require('../Models/CartSchema');
const { Product } = require('../Models/ProductSchema');

const OrderController = {
    // Create a new order from cart
    createOrder: async (req, res) => {
        try {
            const { userId } = req.user;
            const { shippingAddress, paymentMethod } = req.body;

            // Get user's cart
            const cart = await CartUser.findOne({ userId }).populate('items.productId');
            
            if (!cart || !cart.items || cart.items.length === 0) {
                return res.status(400).json({ 
                    success: false, 
                    message: 'Cart is empty' 
                });
            }

            // Calculate total and prepare order items
            let total = 0;
            const orderItems = cart.items.map(item => {
                const itemTotal = item.productId.price * item.quantity;
                total += itemTotal;
                
                return {
                    productId: item.productId._id,
                    quantity: item.quantity,
                    price: item.productId.price
                };
            });

            // Create new order
            const order = new Order({
                userId,
                items: orderItems,
                total,
                shippingAddress,
                paymentMethod,
                paymentStatus: 'completed' // For demo purposes
            });

            await order.save();

            // Clear the cart after successful order
            await CartUser.findOneAndUpdate(
                { userId },
                { $set: { items: [] } }
            );

            res.status(201).json({
                success: true,
                message: 'Order created successfully',
                order: {
                    _id: order._id,
                    orderNumber: order.orderNumber,
                    total: order.total,
                    status: order.status,
                    createdAt: order.createdAt
                }
            });

        } catch (error) {
            console.error('Error creating order:', error);
            res.status(500).json({
                success: false,
                message: 'Error creating order',
                error: error.message
            });
        }
    },

    // Get orders for a specific user
    getUserOrders: async (req, res) => {
        try {
            const { userId } = req.user;

            const orders = await Order.find({ userId })
                .populate('items.productId')
                .sort({ createdAt: -1 });

            res.status(200).json({
                success: true,
                orders: orders
            });

        } catch (error) {
            console.error('Error fetching user orders:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching orders',
                error: error.message
            });
        }
    },

    // Get all orders (admin only)
    getAllOrders: async (req, res) => {
        try {
            const orders = await Order.find()
                .populate('userId', 'name email')
                .populate('items.productId')
                .sort({ createdAt: -1 });

            res.status(200).json({
                success: true,
                orders: orders
            });

        } catch (error) {
            console.error('Error fetching all orders:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching orders',
                error: error.message
            });
        }
    },

    // Update order status
    updateOrderStatus: async (req, res) => {
        try {
            const { orderId } = req.params;
            const { status } = req.body;

            const order = await Order.findByIdAndUpdate(
                orderId,
                { status },
                { new: true }
            ).populate('items.productId');

            if (!order) {
                return res.status(404).json({
                    success: false,
                    message: 'Order not found'
                });
            }

            res.status(200).json({
                success: true,
                message: 'Order status updated successfully',
                order: order
            });

        } catch (error) {
            console.error('Error updating order status:', error);
            res.status(500).json({
                success: false,
                message: 'Error updating order status',
                error: error.message
            });
        }
    },

    // Get specific order
    getOrder: async (req, res) => {
        try {
            const { orderId } = req.params;
            const { userId } = req.user;

            const order = await Order.findById(orderId)
                .populate('items.productId')
                .populate('userId', 'name email');

            if (!order) {
                return res.status(404).json({
                    success: false,
                    message: 'Order not found'
                });
            }

            // Check if user is authorized to view this order
            if (order.userId._id.toString() !== userId && req.user.role !== 'admin') {
                return res.status(403).json({
                    success: false,
                    message: 'Not authorized to view this order'
                });
            }

            res.status(200).json({
                success: true,
                order: order
            });

        } catch (error) {
            console.error('Error fetching order:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching order',
                error: error.message
            });
        }
    }
};

module.exports = OrderController;
