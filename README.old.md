# Stationery Shop - React Native Frontend

A comprehensive React Native application for a stationery shop with separate admin and user interfaces.

## Features

### Authentication
- **Role-based login system** (Admin/User)
- **User registration** with form validation
- **Demo credentials** provided for easy testing
- **Persistent authentication** using AsyncStorage

### Admin Features
- **Admin Dashboard** with business statistics
- **Catalogue Management** 
  - Add/Edit/Delete products
  - Excel file upload for bulk product import
  - Category-based organization
  - Stock tracking with low stock alerts
- **Search and filter** products
- **Modern UI** with Material Design components

### User Features
- **User Dashboard** with featured products and categories
- **Product Catalogue** 
  - Browse products by category
  - Search functionality
  - Product ratings and stock status
- **Shopping Cart**
  - Add items to cart
  - Update quantities
  - Remove items
  - Cart persistence across sessions
- **Quotation System**
  - Request quotations for bulk orders
  - View quotation history
  - Add custom notes for special requirements
  - Automatic pricing calculations with discounts and taxes
- **Payment Integration**
  - Multiple payment methods (Card, UPI, Cash on Delivery)
  - Secure payment forms
  - Order tracking
  - Shipping address management

## Demo Credentials

### Admin Access
- **Email:** admin@shop.com
- **Password:** admin123

### User Access
- **Email:** user@shop.com
- **Password:** user123

## Tech Stack

- **React Native** with Expo
- **React Navigation** for screen navigation
- **React Native Paper** for Material Design UI
- **AsyncStorage** for local data persistence
- **Axios** for API communication (ready for backend integration)

## Installation & Setup

1. **Clone the repository**
   ```bash
   cd /Users/jayant.jain1/workspace/personal/ppw-fe/stationery-shop
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - Install Expo Go app on your mobile device
   - Scan the QR code displayed in terminal
   
   Or run on emulator:
   ```bash
   npm run android  # For Android emulator
   npm run ios      # For iOS simulator
   ```

## Project Structure

```
stationery-shop/
├── screens/
│   ├── auth/           # Authentication screens
│   ├── admin/          # Admin-specific screens
│   └── user/           # User-specific screens
├── navigation/         # Navigation configuration
├── context/           # React Context for state management
├── components/        # Reusable UI components
└── utils/            # API utilities and helpers
```

## Backend Integration

The app is designed to work with a Spring Boot backend. Update the API base URL in `utils/api.js`:

```javascript
const BASE_URL = 'http://your-backend-url:8080/api';
```

### Expected API Endpoints

#### Authentication
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration

#### Catalogue Management
- `GET /catalogue` - Get all products
- `POST /admin/catalogue/upload` - Excel upload
- `POST /admin/catalogue/item` - Add product
- `PUT /admin/catalogue/item/:id` - Update product
- `DELETE /admin/catalogue/item/:id` - Delete product

#### Cart Operations
- `POST /cart/add` - Add item to cart
- `GET /cart/:userId` - Get user's cart
- `PUT /cart/item/:id` - Update cart item
- `DELETE /cart/item/:id` - Remove from cart

#### Quotations
- `POST /quotation/request` - Request quotation
- `GET /quotation/user/:userId` - Get user quotations

#### Payments
- `POST /payment/initiate` - Initiate payment
- `GET /payment/status/:id` - Check payment status

## Key Features Highlights

### Excel Upload for Catalogue
- Supports bulk product import via Excel files
- Automatic validation and error handling
- Progress indicators during upload

### Smart Cart Management
- Real-time quantity updates
- Automatic total calculations
- Cart persistence across app sessions

### Comprehensive Quotation System
- Automatic discount calculations for bulk orders
- Tax calculations (GST)
- Quotation approval workflow
- Valid until date tracking

### Multi-Payment Support
- Credit/Debit card payments
- UPI integration
- Cash on Delivery option
- Secure payment forms with validation

### Responsive Design
- Works on both phones and tablets
- Material Design components
- Smooth animations and transitions
- Loading states and error handling

## Future Enhancements

1. **Push notifications** for order updates
2. **Inventory tracking** with real-time stock updates
3. **Order history** and tracking
4. **Customer reviews** and ratings
5. **Barcode scanning** for quick product addition
6. **Multi-language support**
7. **Dark theme** support

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.