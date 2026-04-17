# 🌱 Urban Farming Platform - Frontend

A modern, responsive Next.js frontend for the Interactive Urban Farming Platform.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Form Handling**: React Hook Form + Zod
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running on http://localhost:5000

## 🛠️ Installation

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
frontend/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page
│   ├── login/
│   │   └── page.tsx        # Login page
│   ├── register/
│   │   └── page.tsx        # Registration page
│   └── dashboard/
│       └── page.tsx        # User dashboard
├── components/
│   ├── auth/
│   │   ├── AuthProvider.tsx
│   │   ├── LoginForm.tsx
│   │   └── RegisterForm.tsx
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       └── Card.tsx
├── lib/
│   └── api/
│       ├── client.ts       # Axios client with interceptors
│       └── auth.ts         # Auth API calls
├── store/
│   └── authStore.ts        # Zustand auth store
├── types/
│   └── index.ts            # TypeScript types
└── hooks/
    └── (custom hooks)
```

## 🎨 Features

### Implemented
- ✅ Responsive design with Tailwind CSS
- ✅ User authentication (Login/Register)
- ✅ JWT token management
- ✅ Protected routes
- ✅ Role-based UI (Admin, Vendor, Customer)
- ✅ Global state management with Zustand
- ✅ Form validation with Zod
- ✅ Toast notifications
- ✅ Modern UI components
- ✅ Dashboard with role-specific content

### To Be Implemented
- [ ] Marketplace page with product listings
- [ ] Product detail pages
- [ ] Shopping cart functionality
- [ ] Rental spaces listing and booking
- [ ] Community forum
- [ ] Plant tracking interface
- [ ] Vendor management pages
- [ ] Admin panel
- [ ] Order management
- [ ] User profile management
- [ ] Real-time notifications (WebSocket)
- [ ] Image upload functionality
- [ ] Search and filtering
- [ ] Pagination components

## 🔐 Authentication Flow

1. User registers or logs in
2. JWT token is stored in localStorage
3. Token is automatically attached to API requests
4. Protected routes check authentication status
5. Expired tokens trigger automatic logout

## 🎯 Available Pages

- `/` - Home page with features overview
- `/login` - User login
- `/register` - User registration
- `/dashboard` - User dashboard (protected)
- `/marketplace` - Product marketplace (coming soon)
- `/rental-spaces` - Garden space rentals (coming soon)
- `/community` - Community forum (coming soon)

## 🧩 Key Components

### UI Components
- **Button**: Customizable button with variants and loading states
- **Input**: Form input with label and error display
- **Card**: Container component for content sections

### Auth Components
- **LoginForm**: Login form with validation
- **RegisterForm**: Registration form with role selection
- **AuthProvider**: Loads user data on app initialization

### Layout Components
- **Navbar**: Navigation bar with auth state
- **Footer**: Site footer with links

## 📱 Responsive Design

The application is fully responsive and works on:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1280px+)

## 🎨 Color Scheme

- **Primary**: Green (Sustainable farming theme)
- **Secondary**: Gray
- **Accent**: Various colors for different features
- **Background**: White and light gray

## 🔧 Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type check
npm run type-check
```

## 🌐 API Integration

The frontend communicates with the backend API through:
- Axios client with interceptors
- Automatic token attachment
- Error handling
- Response transformation

## 📦 Dependencies

### Production
- next - React framework
- react & react-dom - UI library
- typescript - Type safety
- tailwindcss - Styling
- axios - HTTP client
- zustand - State management
- react-hook-form - Form handling
- zod - Schema validation
- @hookform/resolvers - Form validation integration
- react-hot-toast - Notifications
- lucide-react - Icons
- date-fns - Date utilities

### Development
- @types/* - TypeScript definitions
- eslint - Code linting
- eslint-config-next - Next.js ESLint config

## 🚧 TODO

### High Priority
- [ ] Implement marketplace with product listings
- [ ] Add shopping cart functionality
- [ ] Create rental space booking system
- [ ] Build community forum interface

### Medium Priority
- [ ] Add user profile management
- [ ] Implement order tracking
- [ ] Create vendor dashboard
- [ ] Add admin panel

### Low Priority
- [ ] Add dark mode support
- [ ] Implement PWA features
- [ ] Add internationalization (i18n)
- [ ] Create mobile app version

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Zustand](https://github.com/pmndrs/zustand)
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)

## 📄 License

ISC

## 👥 Contributors

Frontend Developer Assignment Project
