import express, { Application } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';
import { generalLimiter } from './middleware/rateLimit.middleware';

// Import routes
import authRoutes from './modules/auth/auth.routes';
import certificationRoutes from './modules/certifications/certification.routes';
import communityRoutes from './modules/community/community.routes';
import orderRoutes from './modules/orders/order.routes';
import plantRoutes from './modules/plants/plant.routes';
import productRoutes from './modules/products/product.routes';
import rentalRoutes from './modules/rentals/rental.routes';
import vendorRoutes from './modules/vendors/vendor.routes';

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
app.use('/api/v1/vendors', vendorRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/rental-spaces', rentalRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/community-posts', communityRoutes);
app.use('/api/v1/certifications', certificationRoutes);
app.use('/api/v1/plants', plantRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
