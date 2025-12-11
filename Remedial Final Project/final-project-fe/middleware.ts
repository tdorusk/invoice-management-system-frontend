import { authMiddleware } from './src/middlewares/auth.middleware';

// Export the auth middleware as the default middleware
export { authMiddleware as middleware };

export const config = {
  matcher: [
    '/dashboard/:path*', 
  ],
};
