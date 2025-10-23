import express from 'express';

import authRoutes from './routes/auth.routes.js';
import productsRoutes from './routes/products.routes.js';
import ordersRoutes from './routes/orders.routes.js';
import historyRoutes from './routes/history.routes.js';

const app = express();

app.use(express.json());

app.use('/auth', authRoutes);
app.use('/products', productsRoutes);
app.use('/orders', ordersRoutes);
app.use('/history', historyRoutes);

export default app;