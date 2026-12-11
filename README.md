# 🌱 UrbanAgro - Interactive Urban Farming Platform

A comprehensive full-stack platform connecting urban farmers, gardening enthusiasts, and individuals in metropolitan areas. The platform enables users to rent garden spaces, buy organic produce, track plant growth, and share knowledge about sustainable farming techniques.

**Database**: Supabase PostgreSQL (Online Cloud Database)

## 📋 Project Overview

**UrbanAgro** is a complete implementation of the Junior Backend Developer Assignment, featuring:

- **Backend**: Express.js + Prisma + PostgreSQL
- **Frontend**: Next.js + TypeScript + Tailwind CSS
- **Database**: Supabase PostgreSQL (Cloud-hosted)
- **Authentication**: JWT-based with role-based access control
- **Real-time Features**: WebSocket support for plant tracking
- **API Documentation**: Swagger/OpenAPI ready
- **Schema**: Fully relational with migrations and seeders

## 🎯 Key Features

### For Customers
- 🛒 Browse and purchase organic produce
- 🏡 Rent garden spaces from local farmers
- 🌱 Track plant growth and health
- 💬 Participate in community discussions
- 📦 Manage orders and rentals

### For Vendors (Urban Farmers)
- 🚜 Manage farm profiles and spaces
- 📦 List and sell organic produce
- 📜 Submit sustainability certifications
- 📊 Track sales and inventory
- 🌾 Monitor harvest schedules

### For Admins
- 👥 Manage users and vendors
- ✅ Approve certifications
- 📊 Monitor platform activity
- 🔍 Validate product listings
- 🛡️ Ensure platform integrity

## 🏗️ Architecture

```
urban-farming-platform/
├── backend/                 # Express.js API
│   ├── prisma/             # Database schema & migrations
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── middleware/     # Auth, error handling, rate limiting
│   │   ├── modules/        # Feature modules
│   │   ├── utils/          # Helper functions
│   │   ├── app.ts          # Express app setup
│   │   └── server.ts       # Server entry point
│   └── package.json
│
├── frontend/               # Next.js application
│   ├── app/               # Next.js app router pages
│   ├── components/        # React components
│   ├── lib/              # API client & utilities
│   ├── store/            # State management
│   ├── types/            # TypeScript definitions
│   └── package.json
│
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- npm or yarn
- Supabase account (database already configured)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd urban-farming-platform
```

### 2. Set Up Backend

```bash
cd backend

# Install dependencies
npm install

# Database is already configured with Supabase!
# The .env file is already set up with credentials

# Set up database
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed

# Start backend server
npm run dev
```

Backend will run on http://localhost:5000

**Note**: The database is already configured to use Supabase PostgreSQL. No local PostgreSQL installation needed!

### 3. Set Up Frontend

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
# Edit .env.local if needed

# Start frontend server
npm run dev
```

Frontend will run on http://localhost:3000

## 🔑 Test Credentials

After seeding the database, you can use these credentials:

| Role     | Email                    | Password    |
|----------|--------------------------|-------------|
| Admin    | admin@urbanfarm.com      | password123 |
| Vendor   | vendor1@urbanfarm.com    | password123 |
| Customer | customer1@urbanfarm.com  | password123 |

## 📊 Database Schema

### Core Entities
- **User**: Authentication and profile data
- **VendorProfile**: Farm information and certifications
- **Produce**: Product listings with organic certification
- **RentalSpace**: Available garden plots
- **Rental**: Active space rentals
- **Order**: Purchase transactions
- **CommunityPost**: Forum discussions
- **SustainabilityCert**: Organic certifications
- **PlantTracking**: Real-time plant monitoring

## 🔐 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Role-based access control (RBAC)
- ✅ Rate limiting on sensitive routes
- ✅ Input validation with Zod
- ✅ SQL injection protection via Prisma ORM
- ✅ CORS configuration
- ✅ Secure HTTP headers

## 📡 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `GET /api/v1/auth/profile` - Get user profile

### Vendors (Coming Soon)
- `POST /api/v1/vendors` - Create vendor profile
- `GET /api/v1/vendors` - List vendors
- `GET /api/v1/vendors/:id` - Get vendor details
- `PATCH /api/v1/vendors/:id` - Update vendor

### Products (Coming Soon)
- `POST /api/v1/products` - Create product
- `GET /api/v1/products` - List products (with pagination)
- `GET /api/v1/products/:id` - Get product details
- `PATCH /api/v1/products/:id` - Update product
- `DELETE /api/v1/products/:id` - Delete product

### Rental Spaces (Coming Soon)
- `POST /api/v1/rental-spaces` - Create rental space
- `GET /api/v1/rental-spaces` - List spaces (with location search)
- `GET /api/v1/rental-spaces/:id` - Get space details
- `POST /api/v1/rental-spaces/:id/book` - Book a space

### Orders (Coming Soon)
- `POST /api/v1/orders` - Create order
- `GET /api/v1/orders` - List user orders
- `GET /api/v1/orders/:id` - Get order details

### Community (Coming Soon)
- `POST /api/v1/posts` - Create post
- `GET /api/v1/posts` - List posts
- `GET /api/v1/posts/:id` - Get post details

### Certifications (Coming Soon)
- `POST /api/v1/certifications` - Submit certification
- `GET /api/v1/certifications` - List certifications
- `PATCH /api/v1/certifications/:id/approve` - Approve certification (Admin)

## 📦 Seeded Data

The database seeder creates:
- 1 Admin user
- 10 Vendors with farm profiles
- 5 Customers
- 100 Products across 5 categories
- 30 Rental spaces
- 10 Sustainability certifications
- 20 Community posts

## 🎨 Frontend Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern UI with Tailwind CSS
- ✅ Form validation
- ✅ Toast notifications
- ✅ Loading states
- ✅ Error handling
- ✅ Protected routes
- ✅ Role-based UI components

## 🧪 Testing

### Backend Testing (Coming Soon)
```bash
cd backend
npm test
```

### Frontend Testing (Coming Soon)
```bash
cd frontend
npm test
```

## 📈 Performance

- Database indexing on frequently queried fields
- Pagination for large datasets
- Rate limiting to prevent abuse
- Optimized API responses
- Lazy loading on frontend
- Image optimization (Next.js)

## 🚧 Roadmap

### Phase 1 (Current)
- [x] Project setup
- [x] Authentication system
- [x] Database schema
- [x] Basic frontend UI
- [x] User dashboard

### Phase 2 (Next)
- [ ] Complete all API endpoints
- [ ] Marketplace implementation
- [ ] Rental space booking
- [ ] Community forum
- [ ] Plant tracking with WebSocket

### Phase 3 (Future)
- [ ] Admin panel
- [ ] Vendor analytics
- [ ] Payment integration
- [ ] Email notifications
- [ ] Mobile app
- [ ] Advanced search & filters

## 📚 Documentation

- [Vercel Deployment Guide](./DEPLOYMENT_GUIDE_VERCEL.md) - **Frontend on Vercel + backend deployment flow**
- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)
- [UrbanAgro Status Report](./URBANAGRO_STATUS_REPORT.md) - **Comprehensive project status**
- [Supabase Setup Guide](./SUPABASE_SETUP.md) - **Database configuration**
- [Architecture Documentation](./ARCHITECTURE.md)
- [Setup Guide](./SETUP_GUIDE.md)
- [API Documentation](./docs/api.md) (Coming Soon)

## 🛠️ Tech Stack

### Backend
- Express.js - Web framework
- Prisma - ORM
- PostgreSQL - Database
- TypeScript - Type safety
- JWT - Authentication
- Zod - Validation
- Socket.io - Real-time features

### Frontend
- Next.js 15 - React framework
- TypeScript - Type safety
- Tailwind CSS - Styling
- Zustand - State management
- React Hook Form - Forms
- Axios - HTTP client
- Lucide React - Icons

## 🤝 Contributing

This is an assignment project. For production use, please:
1. Add comprehensive tests
2. Implement all TODO features
3. Add proper error logging
4. Set up CI/CD pipeline
5. Add monitoring and analytics

## 📄 License

ISC

## 👨‍💻 Developer

Junior Backend Developer Assignment Project

---

**Note**: This is a development version. For production deployment, ensure proper security measures, environment configuration, and testing are in place.
