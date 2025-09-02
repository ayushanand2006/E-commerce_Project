# QuickMart E-commerce Platform

A full-stack e-commerce application built with React, Node.js, Express, and MongoDB.

## 🚀 Features

### Frontend (React)
- **Modern UI/UX**: Built with Bootstrap 5 and custom CSS
- **Responsive Design**: Works perfectly on all devices
- **User Authentication**: Login/Register with JWT
- **Product Catalog**: Browse and search products
- **Shopping Cart**: Add, remove, and update cart items
- **Order History**: View past orders
- **Admin Panel**: Complete admin dashboard for managing the store

### Backend (Node.js/Express)
- **RESTful API**: Complete CRUD operations
- **JWT Authentication**: Secure user authentication
- **File Upload**: Product image upload with Multer
- **MongoDB Integration**: NoSQL database with Mongoose
- **Admin Management**: User, product, and order management

## 📁 Project Structure

```
QuickMart/
├── Backend/
│   ├── Controller/
│   │   ├── UserController.js
│   │   ├── ProductController.js
│   │   ├── CartController.js
│   │   └── AdminController.js
│   ├── Models/
│   │   ├── UserSchema.js
│   │   ├── ProductSchema.js
│   │   └── CartSchema.js
│   ├── Routes/
│   │   └── Routes.js
│   ├── Uploads/
│   ├── server.js
│   ├── jwt.js
│   ├── upload.js
│   ├── createAdmin.js
│   ├── addSampleProducts.js
│   └── package.json
└── Frontend/
    └── E-commerce/
        ├── src/
        │   ├── components/
        │   │   ├── Navbar.jsx
        │   │   └── Footer.jsx
        │   ├── pages/
        │   │   ├── Home.jsx
        │   │   ├── Login.jsx
        │   │   ├── Register.jsx
        │   │   ├── Cart.jsx
        │   │   ├── History.jsx
        │   │   ├── Admin.jsx
        │   │   └── ProductDetail.jsx
        │   ├── App.jsx
        │   ├── main.jsx
        │   └── index.css
        └── package.json
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Backend Setup

1. **Navigate to Backend directory:**
   ```bash
   cd Backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment variables:**
   Create a `.env` file in the Backend directory:
   ```env
   JWT_SECRET=your_jwt_secret_key_here
   JWT_EXPIRATION=24h
   MONGODB_URI=mongodb://127.0.0.1:27017/jwt
   PORT=3000
   ```

4. **Start MongoDB:**
   Make sure MongoDB is running on your system.

5. **Create Admin User:**
   ```bash
   node createAdmin.js
   ```
   This creates an admin user with:
   - Email: `admin@quickmart.com`
   - Password: `admin123`

6. **Add Sample Products (Optional):**
   ```bash
   node addSampleProducts.js
   ```

7. **Start the backend server:**
   ```bash
   npm start
   ```
   The backend will run on `http://localhost:3000`

### Frontend Setup

1. **Navigate to Frontend directory:**
   ```bash
   cd Frontend/E-commerce
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

## 🔐 Authentication

### Admin Credentials
- **Email:** `admin@quickmart.com`
- **Password:** `admin123`

### User Registration
Users can register with:
- First Name
- Last Name
- Email
- Password

## 📊 API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login

### Products
- `GET /api/getAllProducts` - Get all products
- `GET /api/getSingleProduct/:id` - Get single product
- `POST /api/productAdd` - Add product (Admin only)
- `PUT /api/updateProduct/:id` - Update product (Admin only)
- `DELETE /api/deleteProduct/:id` - Delete product (Admin only)

### Cart
- `POST /api/addToCart` - Add item to cart
- `GET /api/getCart` - Get user's cart
- `PUT /api/updateCart/:productId` - Update cart item quantity
- `DELETE /api/deletedProduct/:id` - Remove item from cart

### Admin (Admin only)
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/analytics` - Get order analytics
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:userId/role` - Update user role
- `DELETE /api/admin/users/:userId` - Delete user
- `GET /api/admin/products` - Get all products for admin
- `POST /api/admin/products` - Add new product
- `PUT /api/admin/products/:productId` - Update product
- `DELETE /api/admin/products/:productId` - Delete product

## 🎨 Frontend Features

### User Features
- **Home Page**: Product catalog with search and filtering
- **Product Details**: Detailed product information
- **Shopping Cart**: Add/remove items, update quantities
- **Order History**: View past orders
- **User Profile**: Manage account information

### Admin Features
- **Dashboard**: Overview of sales, users, and products
- **User Management**: View, edit, and delete users
- **Product Management**: Add, edit, and delete products
- **Order Analytics**: View order history and revenue
- **Role Management**: Promote users to admin

## 🗄️ Database Schema

### User Schema
```javascript
{
  firstName: String (required),
  lastName: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ['user', 'admin'], default: 'user'),
  timestamps: true
}
```

### Product Schema
```javascript
{
  title: String (required),
  description: String (required),
  price: Number (required, min: 0),
  category: String (required, default: 'General'),
  image: String (required),
  rating: Number (default: 4.5, min: 0, max: 5),
  stock: Number (default: 100, min: 0),
  timestamps: true
}
```

### Cart Schema
```javascript
{
  userId: ObjectId (ref: 'User', required),
  items: [{
    productId: ObjectId (ref: 'Product', required),
    quantity: Number (required, min: 1)
  }],
  timestamps: true
}
```

## 🔧 Technologies Used

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool
- **Bootstrap 5** - CSS framework
- **React Router DOM** - Client-side routing
- **React Icons** - Icon library
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload handling

## 🚀 Deployment

### Backend Deployment
1. Set up environment variables on your hosting platform
2. Install dependencies: `npm install`
3. Start the server: `npm start`

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy the `dist` folder to your hosting platform

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For support and questions, please contact the development team.

---

**QuickMart E-commerce Platform** - Your complete e-commerce solution! 🛒✨
