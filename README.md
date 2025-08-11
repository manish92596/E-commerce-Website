# E-Commerce Website

A full-stack e-commerce application built with Angular frontend and ASP.NET Core backend, featuring SQL Server database and Razorpay payment integration.

## Features

### Frontend (Angular)
- Modern, responsive design with Material UI
- Product catalog with search and filtering
- Shopping cart functionality
- User authentication and registration
- Order management
- Razorpay payment integration
- Mobile-first responsive design

### Backend (ASP.NET Core)
- RESTful API with JWT authentication
- Entity Framework Core with SQL Server
- Product and category management
- Order processing system
- Razorpay payment integration
- Comprehensive error handling

## Tech Stack

### Frontend
- Angular 18
- Angular Material
- TypeScript
- SCSS
- RxJS

### Backend
- ASP.NET Core 8.0
- Entity Framework Core
- SQL Server
- JWT Authentication
- AutoMapper
- Razorpay SDK

## Prerequisites

- Node.js (v18 or higher)
- .NET 8.0 SDK
- SQL Server (LocalDB or full version)
- Visual Studio or VS Code

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Restore NuGet packages:
   ```bash
   dotnet restore
   ```

3. Update the connection string in `appsettings.json`:
   ```json
   {
     "ConnectionStrings": {
       "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=ECommerceDB;Trusted_Connection=true;MultipleActiveResultSets=true"
     }
   }
   ```

4. Update Razorpay settings in `appsettings.json`:
   ```json
   {
     "RazorpaySettings": {
       "KeyId": "your_razorpay_key_id",
       "KeySecret": "your_razorpay_key_secret"
     }
   }
   ```

5. Create and run database migrations:
   ```bash
   dotnet ef migrations add InitialCreate
   dotnet ef database update
   ```

6. Run the backend API:
   ```bash
   dotnet run
   ```

The API will be available at `https://localhost:7001`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update the API URL in `src/environments/environment.ts`:
   ```typescript
   export const environment = {
     production: false,
     apiUrl: 'https://localhost:7001/api'
   };
   ```

4. Update Razorpay key in `src/app/services/payment.service.ts`:
   ```typescript
   const options = {
     key: 'your_razorpay_key_id', // Replace with your Razorpay key
   };
   ```

5. Run the Angular development server:
   ```bash
   npm start
   ```

The frontend will be available at `http://localhost:4200`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/category/{categoryId}` - Get products by category
- `GET /api/products/search?term={searchTerm}` - Search products
- `POST /api/products` - Create product (authenticated)
- `PUT /api/products/{id}` - Update product (authenticated)
- `DELETE /api/products/{id}` - Delete product (authenticated)

### Categories
- `GET /api/categories` - Get all categories

### Orders
- `POST /api/orders` - Create order (authenticated)
- `GET /api/orders` - Get user orders (authenticated)
- `GET /api/orders/{id}` - Get order by ID (authenticated)
- `POST /api/orders/verify-payment` - Verify payment (authenticated)

## Database Schema

### Tables
- `AspNetUsers` - User accounts (Identity)
- `Categories` - Product categories
- `Products` - Product information
- `Orders` - Order details
- `OrderItems` - Order line items

## Payment Integration

The application uses Razorpay for payment processing:

1. Create a Razorpay account at [https://razorpay.com](https://razorpay.com)
2. Get your API keys from the dashboard
3. Update the keys in both backend and frontend configurations
4. Test payments using Razorpay's test mode

## Security Features

- JWT-based authentication
- Password hashing with BCrypt
- CORS configuration
- Input validation and sanitization
- SQL injection prevention with Entity Framework

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.