import express, { Application } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';
import { generalLimiter } from './middleware/rateLimit.middleware';

// Import routes
import authRoutes from './modules/auth/auth.routes';

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(generalLimiter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Urban Farming API is running' });
});

// API Routes
app.use('/api/v1/auth', authRoutes);
// TODO: Add other routes here
// app.use('/api/v1/vendors', vendorRoutes);
// app.use('/api/v1/products', productRoutes);
// app.use('/api/v1/rental-spaces', rentalRoutes);
// app.use('/api/v1/orders', orderRoutes);
// app.use('/api/v1/posts', forumRoutes);
// app.use('/api/v1/certifications', certificationRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
