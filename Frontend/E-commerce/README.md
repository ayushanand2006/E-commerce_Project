# QuickMart E-commerce Platform

A modern, responsive e-commerce platform built with React, Bootstrap, and Node.js.

## Features

- 🛍️ **Product Management**: Browse, search, and view product details
- 🛒 **Shopping Cart**: Add/remove items, update quantities
- 👤 **User Authentication**: Login, registration, and profile management
- 📱 **Responsive Design**: Mobile-first approach with Bootstrap 5
- 🔐 **JWT Authentication**: Secure user sessions
- 📊 **Admin Panel**: Comprehensive dashboard for managing products, users, and orders
- 🎨 **Modern UI**: Beautiful, intuitive interface with smooth animations

## Tech Stack

### Frontend
- **React 19** - Modern React with hooks
- **Bootstrap 5** - Latest Bootstrap for responsive design
- **React Router** - Client-side routing
- **React Icons** - Beautiful icon library
- **Vite** - Fast build tool

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **JWT** - Authentication
- **Multer** - File uploads

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation component
│   └── Footer.jsx      # Footer component
├── pages/              # Page components
│   ├── Home.jsx        # Home page with products
│   ├── Login.jsx       # User login
│   ├── Register.jsx    # User registration
│   ├── Cart.jsx        # Shopping cart
│   ├── History.jsx     # Order history
│   ├── Admin.jsx       # Admin dashboard
│   └── ProductDetail.jsx # Product detail page
├── App.jsx             # Main app component
├── main.jsx            # App entry point
├── App.css             # Component styles
└── index.css           # Global styles
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB running locally

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd QuickMart
   ```

2. **Install dependencies**
   ```bash
   # Frontend dependencies
   cd Frontend/E-commerce
   npm install
   
   # Backend dependencies
   cd ../../Backend
   npm install
   ```

3. **Environment Setup**
   ```bash
   # In Backend directory, create .env file
   MONGODB_URI=mongodb://127.0.0.1:27017/jwt
   JWT_SECRET=your_jwt_secret_here
   PORT=3000
   ```

4. **Start the application**
   ```bash
   # Start backend (from Backend directory)
   npm start
   
   # Start frontend (from Frontend/E-commerce directory)
   npm run dev
   ```

5. **Open your browser**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login
- `GET /api/getAll` - Get user profile

### Products
- `GET /api/getAllProducts` - Get all products
- `GET /api/getSingleProduct/:id` - Get single product
- `POST /api/productAdd` - Add new product (Admin)
- `PUT /api/updateProduct/:id` - Update product (Admin)
- `DELETE /api/deleteProduct/:id` - Delete product (Admin)

### Cart
- `POST /api/addToCart` - Add item to cart
- `GET /api/getCart` - Get user's cart
- `PUT /api/updateCart/:productId` - Update cart item
- `DELETE /api/deletedProduct/:id` - Remove item from cart

## Features in Detail

### 🏠 Home Page
- Hero section with call-to-action
- Product grid with search functionality
- Product cards with hover effects
- Quick add to cart functionality

### 🛒 Shopping Cart
- Add/remove items
- Update quantities
- Real-time price calculation
- Shipping cost calculation
- Checkout process

### 👤 User Management
- Secure authentication with JWT
- User registration and login
- Profile management
- Order history tracking

### 📊 Admin Panel
- Dashboard with statistics
- Product management (CRUD operations)
- User management
- Order tracking and management
- Search and filtering capabilities

### 📱 Responsive Design
- Mobile-first approach
- Bootstrap 5 components
- Custom CSS animations
- Touch-friendly interface

## Customization

### Colors
The application uses a consistent color scheme:
- Primary: `#0052CC` (Blue)
- Success: `#009688` (Teal)
- Warning: `#f39c12` (Orange)
- Danger: `#e74c3c` (Red)

### Styling
- Custom CSS with Bootstrap overrides
- Smooth animations and transitions
- Hover effects and micro-interactions
- Consistent spacing and typography

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.

---

**QuickMart** - Your one-stop destination for quality products at affordable prices! 🚀
