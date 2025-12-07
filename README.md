# LUXE Furniture - Role-Based Authentication E-Commerce Platform

## Project Overview

**LUXE Furniture** is a full-stack e-commerce web application built to demonstrate **role-based authentication and authorization** in a real-world furniture shopping platform. The project showcases how different user roles interact with the system with varying levels of access and privileges.

## Main Purpose

The primary objective of this project is to implement and demonstrate:
- **Role-Based Access Control (RBAC)** with 4 distinct user roles
- **Dynamic content rendering** based on user permissions
- **Secure authentication** with JWT tokens and OTP verification
- **Role-specific features** and business logic
- **Complete e-commerce workflow** from product browsing to order management

## User Roles & Permissions

### 1. **Admin** 🔐
- Full system access and control
- Manage all products (create, edit, delete)
- View and manage all orders
- Access to sales analytics and revenue charts
- View top-performing products
- Manage all users and staff
- Complete dashboard with business insights

### 2. **Staff** 👨‍💼
- Limited administrative access
- View and update order statuses
- Access to basic analytics
- Cannot modify products or user accounts
- Dashboard with order management focus

### 3. **Wholesaler** 🏢
- Special B2B customer role
- Minimum order requirement: ₹2,00,000
- Free shipping in Mumbai
- Bulk purchase discounts
- Company registration with GST number
- Dedicated wholesale pricing and features

### 4. **Regular User** 🛍️
- Standard shopping experience
- Browse and purchase products
- Add items to cart and wishlist
- Free shipping on orders above ₹999
- View order history
- Manage personal account

## Key Features

### Authentication & Security
- ✅ JWT-based authentication
- ✅ OTP verification for new registrations
- ✅ Email-based verification system
- ✅ Protected routes based on roles
- ✅ Secure password hashing with bcrypt
- ✅ Token refresh and session management

### E-Commerce Functionality
- 🛒 Product catalog with categories
- 🔍 Advanced product search and filtering
- 💳 Complete checkout process
- 📦 Order tracking and history
- ❤️ Wishlist management
- 🛍️ Shopping cart with quantity controls
- 💰 Dynamic pricing based on user role

### Admin Dashboard Features
- 📊 Sales analytics with revenue charts
- 📈 Real-time business metrics
- 🏆 Top products performance
- 📋 Order management system
- ➕ Product CRUD operations
- 👥 User management

### Staff Dashboard Features
- 📦 Order status updates
- 📊 Basic sales analytics
- 🔄 Order processing workflow

### Role-Specific Business Logic
- **Wholesalers**: Minimum purchase enforcement, location-based shipping
- **Regular Users**: Free shipping threshold, standard pricing
- **Admin/Staff**: Order fulfillment and inventory management

## Technologies Used

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Component library
- **Framer Motion** - Animations
- **React Router** - Navigation
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **date-fns** - Date formatting

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Nodemailer** - Email service
- **dotenv** - Environment variables

## Project Structure

```
lumina-home-main/
├── src/                          # Frontend React application
│   ├── components/              # Reusable React components
│   │   ├── cart/               # Cart-related components
│   │   ├── home/               # Homepage sections
│   │   ├── layout/             # Layout components (Header, Footer)
│   │   ├── products/           # Product components
│   │   └── ui/                 # shadcn/ui components
│   ├── context/                # React Context providers
│   │   ├── AuthContext.tsx    # Authentication state
│   │   ├── CartContext.tsx    # Shopping cart state
│   │   └── WishlistContext.tsx # Wishlist state
│   ├── pages/                  # Page components
│   │   ├── Index.tsx          # Homepage
│   │   ├── Shop.tsx           # Product listing
│   │   ├── ProductDetail.tsx  # Product details
│   │   ├── Cart.tsx           # Shopping cart
│   │   ├── Checkout.tsx       # Checkout process
│   │   ├── Login.tsx          # Login/Register
│   │   ├── Account.tsx        # User profile
│   │   └── Wishlist.tsx       # Wishlist page
│   ├── lib/                    # Utilities and API
│   └── hooks/                  # Custom React hooks
├── server/                      # Backend Node.js application
│   ├── controllers/            # Request handlers
│   │   ├── authController.js  # Authentication logic
│   │   ├── orderController.js # Order management
│   │   ├── productController.js # Product operations
│   │   └── analyticsController.js # Analytics data
│   ├── models/                 # MongoDB schemas
│   │   ├── User.js            # User model with roles
│   │   ├── Product.js         # Product model
│   │   └── Order.js           # Order model
│   ├── routes/                 # API routes
│   ├── middleware/             # Auth & validation
│   ├── config/                 # Database config
│   └── utils/                  # Utility functions
└── public/                     # Static assets
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn package manager

### Step 1: Clone the Repository
```bash
git clone <YOUR_GIT_URL>
cd lumina-home-main
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Environment Variables

Create a `.env` file in the root directory:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/luxe-furniture
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/luxe-furniture

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_here

# Email Configuration (for OTP)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-specific-password

# Server Port
PORT=5000

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

### Step 4: Start the Backend Server
```bash
npm run server
```
Backend will run on `http://localhost:5000`

### Step 5: Start the Frontend Development Server
```bash
npm run dev
```
Frontend will run on `http://localhost:5173`

## Testing the Application

### Test Accounts

You can register new accounts or use these test credentials:

**Admin Account:**
- Email: `admin@luxe.com`
- Password: `admin123`
- Role: Admin

**Staff Account:**
- Email: `staff@luxe.com`
- Password: `staff123`
- Role: Staff

**Wholesaler Account:**
- Register with role "wholesaler"
- Provide company name and GST number
- Test minimum order requirement (₹2,00,000)

**Regular User:**
- Register with role "user"
- Standard shopping experience

### Testing Role-Based Features

1. **Admin Dashboard**: 
   - Login as admin → Navigate to `/admin/dashboard`
   - Test product management, analytics, order overview

2. **Staff Dashboard**:
   - Login as staff → Navigate to `/staff/dashboard`
   - Test order status updates, limited analytics

3. **Wholesaler Features**:
   - Register as wholesaler
   - Add products worth ₹2,00,000+
   - Test location-based shipping (Mumbai vs other cities)

4. **User Shopping**:
   - Register as user
   - Add products to cart
   - Test ₹999 free shipping threshold
   - Complete checkout and view orders

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-otp` - Verify OTP
- `POST /api/auth/resend-otp` - Resend OTP
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/status` - Update order status (Admin/Staff)

### Analytics
- `GET /api/analytics/sales` - Get sales analytics (Admin/Staff)
- `GET /api/analytics/revenue-chart` - Get revenue data (Admin/Staff)
- `GET /api/analytics/top-products` - Get top products (Admin/Staff)

## Role-Based Access Implementation

### Frontend Protection
```typescript
// AuthContext checks user role
const { user } = useAuth();

// Conditional rendering based on role
{user?.role === 'admin' && <AdminDashboard />}
{user?.role === 'staff' && <StaffDashboard />}
{user?.role === 'wholesaler' && <WholesaleFeatures />}
```

### Backend Protection
```javascript
// Middleware checks JWT and user role
const authMiddleware = (req, res, next) => {
  // Verify JWT token
  // Attach user to request
};

const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied' });
  }
  next();
};
```

## Key Learning Outcomes

This project demonstrates:
- ✅ Full-stack application development
- ✅ Secure authentication and authorization
- ✅ Role-based access control implementation
- ✅ RESTful API design
- ✅ MongoDB database design with relationships
- ✅ React Context API for state management
- ✅ Protected routes and conditional rendering
- ✅ JWT token management
- ✅ Business logic enforcement (wholesaler minimums, shipping rules)
- ✅ Admin dashboard with analytics
- ✅ Complete e-commerce workflow

## Future Enhancements

- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Real-time order notifications with WebSockets
- [ ] Product reviews and ratings
- [ ] Advanced search with Elasticsearch
- [ ] Image upload to cloud storage (Cloudinary)
- [ ] Email notifications for order updates
- [ ] Inventory management system
- [ ] Multi-language support
- [ ] Mobile responsive optimizations
- [ ] Progressive Web App (PWA) features

## Contributing

This is a demonstration project for role-based authentication. Feel free to fork and modify for your own learning purposes.

## License

This project is for educational and demonstration purposes.

## Contact

For questions or feedback about the role-based authentication implementation, please open an issue in the repository.
