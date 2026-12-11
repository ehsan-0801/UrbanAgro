# 🌱 Urban Farming Platform - Backend

A comprehensive backend system for an Interactive Urban Farming Platform built with Express.js, Prisma, and PostgreSQL.

## 🚀 Features

- **Authentication & Authorization**: JWT-based auth with role-based access control (Admin, Vendor, Customer)
- **Vendor Management**: Farm profile creation, certification management
- **Garden Space Rental**: Location-based search and booking system
- **Produce Marketplace**: CRUD operations for organic products
- **Order Management**: Complete order tracking system
- **Community Forum**: Post creation and interaction
- **Sustainability Certification**: Vendor certification verification
- **Plant Tracking**: Real-time plant growth monitoring
- **Rate Limiting**: Protection on sensitive routes
- **Standardized API Responses**: Consistent JSON response structure

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and configure your database connection:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/urban_farming_db?schema=public"
   JWT_SECRET="your-super-secret-jwt-key"
   JWT_EXPIRES_IN="7d"
   PORT=5001
   NODE_ENV="development"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma Client
   npm run prisma:generate
   
   # Run migrations
   npm run prisma:migrate
   
   # Seed the database
   npm run prisma:seed
   ```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

### Prisma Studio (Database GUI)
```bash
npm run prisma:studio
```

## 📁 Project Structure

```
backend/
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts            # Database seeder
├── src/
│   ├── config/
│   │   ├── env.ts         # Environment configuration
│   │   └── prisma.ts      # Prisma client
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   └── rateLimit.middleware.ts
│   ├── modules/
│   │   ├── auth/          # Authentication module
│   │   ├── vendor/        # Vendor management
│   │   ├── product/       # Product marketplace
│   │   ├── rental/        # Garden space rental
│   │   ├── order/         # Order management
│   │   ├── forum/         # Community forum
│   │   ├── certification/ # Sustainability certs
│   │   └── plant-tracking/# Plant tracking
│   ├── utils/
│   │   ├── response.ts    # API response helpers
│   │   ├── jwt.ts         # JWT utilities
│   │   └── hash.ts        # Password hashing
│   ├── app.ts             # Express app setup
│   └── server.ts          # Server entry point
├── package.json
└── tsconfig.json
```

## 🔐 Authentication

### Register
```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "CUSTOMER"
}
```

### Login
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Profile
```http
GET /api/v1/auth/profile
Authorization: Bearer <token>
```

## 📊 Database Schema

### User Roles
- **ADMIN**: Platform management, user approval, certification validation
- **VENDOR**: Farm management, product listing, certification submission
- **CUSTOMER**: Space rental, product purchase, community interaction

### Main Entities
- User
- VendorProfile
- Produce
- RentalSpace
- Rental
- Order
- CommunityPost
- SustainabilityCert
- PlantTracking

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control
- Rate limiting on sensitive routes
- Input validation with Zod
- SQL injection protection via Prisma

## 📝 API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Request successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "error": { ... }
}
```

## 🧪 Seeded Data

After running `npm run prisma:seed`, you'll have:
- 1 Admin user
- 10 Vendors with farm profiles
- 5 Customers
- 100 Products across various categories
- 30 Rental spaces
- 10 Sustainability certifications
- 20 Community posts

### Test Credentials
- **Admin**: admin@urbanfarm.com / password123
- **Vendor**: vendor1@urbanfarm.com / password123
- **Customer**: customer1@urbanfarm.com / password123

## 🚧 TODO

- [ ] Implement vendor routes
- [ ] Implement product routes with pagination
- [ ] Implement rental space routes with location search
- [ ] Implement order routes
- [ ] Implement community forum routes
- [ ] Implement certification routes
- [ ] Implement plant tracking with WebSockets
- [ ] Add Swagger/OpenAPI documentation
- [ ] Add API benchmarking
- [ ] Add unit and integration tests

## 📦 Dependencies

### Production
- express - Web framework
- @prisma/client - Database ORM
- bcryptjs - Password hashing
- jsonwebtoken - JWT authentication
- zod - Input validation
- cors - CORS middleware
- morgan - HTTP logger
- express-rate-limit - Rate limiting
- socket.io - Real-time communication

### Development
- typescript - Type safety
- ts-node - TypeScript execution
- nodemon - Auto-restart
- prisma - Database toolkit

## 📄 License

ISC

## 👥 Contributors

Backend Developer Assignment Project
