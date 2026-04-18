import { Express } from 'express';
import UserRouter from './UserRouter';
import ProductRouter from './ProductRouter';
import CategoryRouter from './CategoryRouter';
import CartRouter from './CartRouter';
import OrderRouter from './OrderRouter';
import ReviewRouter from './ReviewRouter';

const routes = (app: Express): void => {
  app.use('/api/user', UserRouter);
  app.use('/api/product', ProductRouter);
  app.use('/api/category', CategoryRouter);
  app.use('/api/cart', CartRouter);
  app.use('/api/order', OrderRouter);
  app.use('/api/review', ReviewRouter);
};

export default routes;
