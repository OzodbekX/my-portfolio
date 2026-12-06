import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

// Handles locale detection, validation and redirects (e.g. "/" -> "/en").
export default createMiddleware(routing);

export const config = {
  // Skip Next internals, API routes and any path containing a dot (static files).
  matcher: '/((?!api|_next|_vercel|.*\..*).*)'
};
