import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { Suspense, lazy, useEffect } from 'react';

// Shells
import { PublicLayout } from '@/components/layout/PublicLayout';
import { AuthLayout } from '@/components/layout/AuthLayout';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { DashboardProvider } from '@/context/DashboardContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';

// Public Pages
const Home = lazy(() => import('@/pages/index'));
const Cars = lazy(() => import('@/pages/cars/index'));
const Cart = lazy(() => import('@/pages/cart'));
const Checkout = lazy(() => import('@/pages/checkout'));
const CarDetails = lazy(() => import('@/pages/cars/[id]'));
const Categories = lazy(() => import('@/pages/categories'));
const Brands = lazy(() => import('@/pages/brands'));
const Locations = lazy(() => import('@/pages/locations'));
const Offers = lazy(() => import('@/pages/offers'));
const About = lazy(() => import('@/pages/about'));
const Contact = lazy(() => import('@/pages/contact'));
const Gallery = lazy(() => import('@/pages/gallery'));
const Blog = lazy(() => import('@/pages/blog/index'));
const BlogDetails = lazy(() => import('@/pages/blog/[id]'));

// Auth Pages
const Login = lazy(() => import('@/pages/auth/login'));
const Signup = lazy(() => import('@/pages/auth/signup'));
const Otp = lazy(() => import('@/pages/auth/otp'));

// Dashboard Pages
const Dashboard = lazy(() => import('@/pages/dashboard/index'));
const Bookings = lazy(() => import('@/pages/dashboard/bookings'));
const BookingDetails = lazy(() => import('@/pages/dashboard/bookings/[id]'));
const Wishlist = lazy(() => import('@/pages/dashboard/wishlist'));
const Wallet = lazy(() => import('@/pages/dashboard/wallet'));
const Coupons = lazy(() => import('@/pages/dashboard/coupons'));
const Reviews = lazy(() => import('@/pages/dashboard/reviews'));
const Profile = lazy(() => import('@/pages/dashboard/profile'));
const Settings = lazy(() => import('@/pages/dashboard/settings'));
const Referrals = lazy(() => import('@/pages/dashboard/referrals'));
const Notifications = lazy(() => import('@/pages/dashboard/notifications'));
const Support = lazy(() => import('@/pages/dashboard/support'));
const MyDrive = lazy(() => import('@/pages/dashboard/my-drive'));

// Admin Pages
const AdminDashboard  = lazy(() => import('@/pages/admin/index'));
const AdminFleet      = lazy(() => import('@/pages/admin/fleet'));
const AdminBookings   = lazy(() => import('@/pages/admin/bookings'));
const AdminCustomers  = lazy(() => import('@/pages/admin/customers'));
const AdminPayments   = lazy(() => import('@/pages/admin/payments'));
const AdminAnalytics  = lazy(() => import('@/pages/admin/analytics'));
const AdminOffers     = lazy(() => import('@/pages/admin/offers'));
const AdminLocations  = lazy(() => import('@/pages/admin/locations'));
const AdminReviews    = lazy(() => import('@/pages/admin/reviews'));
const AdminBlogs      = lazy(() => import('@/pages/admin/blogs'));
const AdminEmployees  = lazy(() => import('@/pages/admin/employees'));
const AdminRoles      = lazy(() => import('@/pages/admin/roles'));
const AdminSettings   = lazy(() => import('@/pages/admin/settings'));
const AdminLogs       = lazy(() => import('@/pages/admin/logs'));
const AdminEmail      = lazy(() => import('@/pages/admin/email'));

// Booking Flow
const BookingFlow = lazy(() => import('@/pages/booking/index'));
const BookingExtras = lazy(() => import('@/pages/booking/extras'));
const BookingCustomer = lazy(() => import('@/pages/booking/customer'));
const BookingPayment = lazy(() => import('@/pages/booking/payment'));
const BookingConfirmed = lazy(() => import('@/pages/booking/confirmed'));

const NotFound = lazy(() => import('@/pages/not-found'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
  },
});

const Spinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

function AppRouter() {
  return (
    <Suspense fallback={<Spinner />}>
      <Switch>
        {/* Auth */}
        <Route path="/login" component={Login} />
        <Route path="/signup" component={Signup} />
        <Route path="/otp" component={Otp} />

        {/* Public */}
        <Route path="/"><PublicLayout><Home /></PublicLayout></Route>
        <Route path="/cars"><PublicLayout><Cars /></PublicLayout></Route>
        <Route path="/cars/:id"><PublicLayout><CarDetails /></PublicLayout></Route>
        <Route path="/categories"><PublicLayout><Categories /></PublicLayout></Route>
        <Route path="/brands"><PublicLayout><Brands /></PublicLayout></Route>
        <Route path="/locations"><PublicLayout><Locations /></PublicLayout></Route>
        <Route path="/offers"><PublicLayout><Offers /></PublicLayout></Route>
        <Route path="/about"><PublicLayout><About /></PublicLayout></Route>
        <Route path="/contact"><PublicLayout><Contact /></PublicLayout></Route>
        <Route path="/gallery"><PublicLayout><Gallery /></PublicLayout></Route>
        <Route path="/blog"><PublicLayout><Blog /></PublicLayout></Route>
        <Route path="/blog/:id"><PublicLayout><BlogDetails /></PublicLayout></Route>
        <Route path="/cart"><PublicLayout><Cart /></PublicLayout></Route>
        <Route path="/checkout"><PublicLayout><Checkout /></PublicLayout></Route>

        {/* Booking Flow */}
        <Route path="/booking"><PublicLayout><BookingFlow /></PublicLayout></Route>
        <Route path="/booking/extras"><PublicLayout><BookingExtras /></PublicLayout></Route>
        <Route path="/booking/customer"><PublicLayout><BookingCustomer /></PublicLayout></Route>
        <Route path="/booking/payment"><PublicLayout><BookingPayment /></PublicLayout></Route>
        <Route path="/booking/confirmed"><PublicLayout><BookingConfirmed /></PublicLayout></Route>

        {/* User Dashboard — requires login */}
        <Route path="/dashboard"><ProtectedRoute><AuthLayout><Dashboard /></AuthLayout></ProtectedRoute></Route>
        <Route path="/bookings"><ProtectedRoute><AuthLayout><Bookings /></AuthLayout></ProtectedRoute></Route>
        <Route path="/bookings/:id"><ProtectedRoute><AuthLayout><BookingDetails /></AuthLayout></ProtectedRoute></Route>
        <Route path="/wishlist"><ProtectedRoute><AuthLayout><Wishlist /></AuthLayout></ProtectedRoute></Route>
        <Route path="/wallet"><ProtectedRoute><AuthLayout><Wallet /></AuthLayout></ProtectedRoute></Route>
        <Route path="/coupons"><ProtectedRoute><AuthLayout><Coupons /></AuthLayout></ProtectedRoute></Route>
        <Route path="/reviews"><ProtectedRoute><AuthLayout><Reviews /></AuthLayout></ProtectedRoute></Route>
        <Route path="/profile"><ProtectedRoute><AuthLayout><Profile /></AuthLayout></ProtectedRoute></Route>
        <Route path="/settings"><ProtectedRoute><AuthLayout><Settings /></AuthLayout></ProtectedRoute></Route>
        <Route path="/referrals"><ProtectedRoute><AuthLayout><Referrals /></AuthLayout></ProtectedRoute></Route>
        <Route path="/notifications"><ProtectedRoute><AuthLayout><Notifications /></AuthLayout></ProtectedRoute></Route>
        <Route path="/support"><ProtectedRoute><AuthLayout><Support /></AuthLayout></ProtectedRoute></Route>
        <Route path="/my-drive"><ProtectedRoute><AuthLayout><MyDrive /></AuthLayout></ProtectedRoute></Route>

        {/* Admin Panel — requires admin */}
        <Route path="/admin/fleet"><AdminRoute><AdminLayout><AdminFleet /></AdminLayout></AdminRoute></Route>
        <Route path="/admin/bookings"><AdminRoute><AdminLayout><AdminBookings /></AdminLayout></AdminRoute></Route>
        <Route path="/admin/customers"><AdminRoute><AdminLayout><AdminCustomers /></AdminLayout></AdminRoute></Route>
        <Route path="/admin/payments"><AdminRoute><AdminLayout><AdminPayments /></AdminLayout></AdminRoute></Route>
        <Route path="/admin/analytics"><AdminRoute><AdminLayout><AdminAnalytics /></AdminLayout></AdminRoute></Route>
        <Route path="/admin/offers"><AdminRoute><AdminLayout><AdminOffers /></AdminLayout></AdminRoute></Route>
        <Route path="/admin/locations"><AdminRoute><AdminLayout><AdminLocations /></AdminLayout></AdminRoute></Route>
        <Route path="/admin/reviews"><AdminRoute><AdminLayout><AdminReviews /></AdminLayout></AdminRoute></Route>
        <Route path="/admin/blogs"><AdminRoute><AdminLayout><AdminBlogs /></AdminLayout></AdminRoute></Route>
        <Route path="/admin/employees"><AdminRoute><AdminLayout><AdminEmployees /></AdminLayout></AdminRoute></Route>
        <Route path="/admin/roles"><AdminRoute><AdminLayout><AdminRoles /></AdminLayout></AdminRoute></Route>
        <Route path="/admin/settings"><AdminRoute><AdminLayout><AdminSettings /></AdminLayout></AdminRoute></Route>
        <Route path="/admin/logs"><AdminRoute><AdminLayout><AdminLogs /></AdminLayout></AdminRoute></Route>
        <Route path="/admin/email"><AdminRoute><AdminLayout><AdminEmail /></AdminLayout></AdminRoute></Route>
        <Route path="/admin"><AdminRoute><AdminLayout><AdminDashboard /></AdminLayout></AdminRoute></Route>

        <Route><PublicLayout><NotFound /></PublicLayout></Route>
      </Switch>
    </Suspense>
  );
}

/** Redirects to /login if not authenticated */
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) navigate("/login");
  }, [isLoading, isAuthenticated, navigate]);

  if (isLoading) return <Spinner />;
  if (!isAuthenticated) return null;
  return <>{children}</>;
}

/** Redirects to /login if not authenticated, to /dashboard if not admin */
function AdminRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isAdmin, isLoading, user } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) { navigate("/login"); return; }
    if (!isAdmin) { navigate("/dashboard"); }
  }, [isLoading, isAuthenticated, isAdmin, navigate]);

  if (isLoading) return <Spinner />;
  if (!isAuthenticated || !isAdmin) return null;
  return <>{children}</>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <DashboardProvider>
              <TooltipProvider>
                <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
                  <AppRouter />
                </WouterRouter>
                <Toaster />
              </TooltipProvider>
            </DashboardProvider>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
