import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedAdminRoute, ProtectedUserRoute } from "./ProtectedRoute";
import Dashboard from "@/admin/page/dashboard/Dashboard";
import Events from "@/admin/page/event/Events";
import Layout from "@/layout/Layout";
import Account from "@/page/account/Account";
import Login from "@/page/auth/Login";
import Cart from "@/page/cart/Cart";
import Checkout from "@/page/chekout/Checkout";
import Event from "@/page/event/Event";
import EventDetails from "@/page/eventDetails/EventDetails";
import Home from "@/page/home/Home";
import AdminLayout from "@/layout/AdminLayout";
import BookingOrder from "@/admin/page/booking/BookingOrder";
import BookingStatusPage from "@/admin/page/booking/BookingStatusPage";
import AdminBookingDetails from "@/admin/page/booking/AdminBookingDetails";
import Customer from "@/admin/page/customer/Customer";
import CustomerDetails from "@/admin/page/customer/CustomerDetails";
import AdminLogin from "@/admin/page/auth/AdminLogin";
import ForgetPassword from "@/admin/page/auth/ForgetPassword";
import ResetPassword from "@/admin/page/auth/ResetPassword";
import Register from "@/page/auth/Register";
import UserForgetPassword from "@/page/auth/ForgetPassword";
import UserResetPassword from "@/page/auth/ResetPassword";
import AdminAccount from "@/admin/page/account/AdminAccount";
import UpdateAdminProfile from "@/admin/page/account/UpdateAdminProfile";
import ChangeAdminPassword from "@/admin/page/account/ChangeAdminPassword";
import Calendar from "@/admin/page/calender/Calender";
import AddEvent from "@/admin/page/event/AddEvent";
import UpdateEvent from "@/admin/page/event/UpdateEvent";
import AdminEventDetails from "@/admin/page/event/AdminEventDetails";
import Email from "@/admin/page/email-support/Email";
import AboutPage from "@/page/about/AboutPage";
import ContactPage from "@/page/contact/ContactPage";
import GalleryPage from "@/page/gallery/GalleryPage";
import BlogPage from "@/page/blog/BlogPage";
import PortfolioPage from "@/page/portfolio/PortfolioPage";
import ArtistPage from "@/page/artist/ArtistPage";
import ArtistDetailPage from "@/page/artist/ArtistDetailPage";
import NotFound from "@/page/404/NotFound";
import Artist from "@/admin/page/artist/Artist";
import PrivacyPolicy from "@/page/privacy-policy/PrivacyPolicy";
import Faqs from "@/page/faqs/Faqs";
import Payment from "@/admin/page/payment/Payment";



const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <AboutPage /> },
      { path: "gallery", element: <GalleryPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "blog", element: <BlogPage/>},
      { path: "portfolio", element: <PortfolioPage /> },
      { path: "artist", element: <ArtistPage /> },
      { path: "artist/:slug", element: <ArtistDetailPage /> },
      { path: "events", element: <Event /> },
      { path: "events/:category", element: <Event /> },
      { path: "events-details/:categoryId/:name/:eventId", element: <EventDetails />},
      { path: "faqs", element: <Faqs /> },
      { path: "privacy-policy", element: <PrivacyPolicy /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "forgot-password", element: <UserForgetPassword /> },
      { path: "resetpassword/:token", element: <UserResetPassword /> },
      // Protected User Routes
      {
        element: <ProtectedUserRoute />,
        children: [
          { path: "cart", element: <Cart /> },
          { path: "checkout", element: <Checkout /> },
          { path: "account/*", element: <Account /> },
        ]
      },
      { path: "*", element: <NotFound /> },
    ],
  },

  // ADMIN ROUTES
  {
    path: "/admin",
    element: <ProtectedAdminRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: "dashboard", element: <Dashboard /> },
          { path: "events", element: <Events /> },
          { path: "create-event", element: <AddEvent /> },
          { path: "update-event", element: <UpdateEvent /> },
          { path: "event-details", element: <Navigate to="/admin/events" replace /> },
          { path: "event-details/:id", element: <AdminEventDetails /> },
          { path: "bookings-orders", element: <BookingOrder /> },
          { path: "booking-pending", element: <BookingStatusPage status="PENDING" /> },
          { path: "booking-confirmed", element: <BookingStatusPage status="CONFIRMED" /> },
          { path: "booking-ongoing", element: <BookingStatusPage status="ONGOING" /> },
          { path: "booking-completed", element: <BookingStatusPage status="COMPLETED" /> },
          { path: "booking-cancelled", element: <BookingStatusPage status="CANCELLED" /> },
          { path: "booking-details", element: <Navigate to="/admin/bookings-orders" replace /> },
          { path: "booking-details/:id", element: <AdminBookingDetails /> },
          { path: "customer-details", element: <Navigate to="/admin/customers" replace /> },
          { path: "customer-details/:id", element: <CustomerDetails /> },
          { path: "artist", element: <Artist/> },
          { path: "customers", element: <Customer/>},
          { path: "payments", element: <Payment /> },
          { path: "payment-successful", element: <Payment statusFilter="SUCCESS" /> },
          { path: "payment-pending", element: <Payment statusFilter="PENDING" /> },
          { path: "payment-failed", element: <Payment statusFilter="FAILED" /> },
          { path: "account/profile", element: <AdminAccount /> },
          { path: "update-profile", element: <UpdateAdminProfile /> },
          { path: "update-password", element: <ChangeAdminPassword /> },
          { path: "calender", element: <Calendar /> },
          { path: "email", element: <Email /> },
        ]
      }
    ],
  },
  {
    path: "/admin/login",
    element: <AdminLogin />,
  },
  {
    path: "/admin/forgot-password",
    element: <ForgetPassword />,
  },
  {
    path: "/admin/resetpassword/:token",
    element: <ResetPassword />,
  },
]);

export default router;