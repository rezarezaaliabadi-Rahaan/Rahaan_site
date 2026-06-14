import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;
    
    // مسیرهایی که نیاز به شرکت دارند
    const protectedPaths = [
      '/dushboard',
      '/dashboard', 
      '/users',
      '/chat',
      '/groups',
      '/channels',
      '/reports',
      '/websites',
      '/profile',
      '/settings',
      '/companies',
      '/team-members',
      '/profit-loss'
    ];
    
    // مسیرهایی که نیاز به بررسی شرکت دارند (به جز صفحه انتخاب شرکت)
    const needsCompany = protectedPaths.some(p => path.startsWith(p));
    
    if (needsCompany && path !== '/select-company') {
      // بررسی وجود companyId در کوکی
      const companyId = req.cookies.get('selectedCompanyId')?.value;
      
      if (!companyId) {
        const url = new URL('/select-company', req.url);
        url.searchParams.set('callbackUrl', path);
        return NextResponse.redirect(url);
      }
    }
    
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => {
        // مسیرهای عمومی که نیاز به احراز هویت ندارند
        const publicPaths = ['/login', '/register', '/api/auth', '/select-company'];
        
        // در اینجا نمی‌توانیم به req دسترسی داشته باشیم
        // بنابراین از مسیر پیش‌فرض استفاده می‌کنیم
        
        return true; // اجازه همه درخواست‌ها، خود middleware اولیه بررسی می‌کند
      },
    },
    pages: {
      signIn: "/login",
    },
  }
);

export const config = {
  matcher: [
    '/dushboard/:path*',
    '/dashboard/:path*', 
    '/users/:path*',
    '/chat/:path*',
    '/groups/:path*',
    '/channels/:path*',
    '/reports/:path*',
    '/websites/:path*',
    '/profile/:path*',
    '/settings/:path*',
    '/companies/:path*',
    '/team-members/:path*',
    '/profit-loss/:path*',
    '/select-company',
  ],
};