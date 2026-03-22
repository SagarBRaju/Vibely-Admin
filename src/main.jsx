import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";

import PublicRoute from "./routes/PublicRoute";
import ProtectedRoute from "./routes/ProtectedRoutes";
import LoginPage from "./pages/auth/LoginPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";
import RequestAccessPage from "./pages/auth/RequestAccessPage";

import DashboardPage from "./pages/dashboard/DashboardPage";

import AdminLayout from "./layouts/AdminLayout";

import AllUsersPage from "./pages/app-user-management/AllUsersPage";
import UserActivityPage from "./pages/app-user-management/UserActivityPage";

import AdminProfilePage from "./pages/admin-profile/AdminProfilePage";

import AppBannerManagementPage from "./pages/app-management/AppBannerManagementPage";
import CouponManagementPage from "./pages/app-management/CouponManagementPage";

import AdminManagementPage from "./pages/admin-management/AdminManagementPage";
import SubscriptionManagementPage from "./pages/app-management/SubscriptionManagementPage";

import UnderConstructionPage from "./pages/generic/UnderConstructionPage";

import PaymentTransactionsPage from "./pages/payments/PaymentTransactionsPage";
import RefundPage from "./pages/payments/RefundPage";

import NotificationPage from "./pages/notifications/NotificationPage";
import NotificationHistoryPage from "./pages/notifications/NotificationHistoryPage";

import LogDashboard from "./pages/app-management/LogDashboard";

import SecurityLogoutPopup from "./pages/generic/SecurityLogoutPopup";
import MyNotificationsPage from "./pages/notifications/MyNotificationsPage";
import NotFoundPage from "./pages/generic/NotFoundPage";

const root = createRoot(document.getElementById("root"));

root.render(
  <StrictMode>
    <SecurityLogoutPopup />
    <BrowserRouter>
      <Routes>
        {/* PUBLIC ROUTE */}

        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/request-access" element={<RequestAccessPage />} />
        </Route>

        {/* PROTECTED ROUTES */}

        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />

            {/* USERS */}
            <Route path="/users" element={<AllUsersPage />} />
            <Route path="/users/activity" element={<UserActivityPage />} />

            {/* APP MANAGEMENT */}

            <Route
              path="/app-management/subscriptions"
              element={<SubscriptionManagementPage />}
            />
            <Route
              path="/app-management/banners"
              element={<AppBannerManagementPage />}
            />
            <Route
              path="/app-management/coupons"
              element={<CouponManagementPage />}
            />
            <Route path="/app-management/logs" element={<LogDashboard />} />

            {/* ADMIN MANAGEMENT */}
            <Route
              path="/admin-management/admin-users"
              element={<AdminManagementPage />}
            />

            {/* PAYMENTS */}
            <Route
              path="/payments/transactions"
              element={<PaymentTransactionsPage />}
            />
            <Route path="/payments/refunds" element={<RefundPage />} />

            {/* NOTIFICATIONS */}
            <Route path="/notifications/send" element={<NotificationPage />} />
            <Route
              path="/notifications/history"
              element={<NotificationHistoryPage />}
            />
            <Route
              path="/notifications/my-notifications"
              element={<MyNotificationsPage />}
            />

            {/* SETTINGS */}
            <Route path="/settings/profile" element={<AdminProfilePage />} />

            {/* FALLBACK */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
