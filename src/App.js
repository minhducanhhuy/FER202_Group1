// src/App.js
import React, { useContext } from "react"; // 1. Thêm useContext
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// 2. Import thêm AuthContext để sử dụng trong ProtectedRoute
import { AuthProvider, AuthContext } from "./context/AuthContext";

import LoginPage from "./pages/LoginPage/LoginPage";
import ProductPage from "./pages/ProductPage/ProductPage";
import MainLayout from "./layouts/MainLayout";
import { LocationProvider } from "./context/LocationContext";
import MasterDataPage from "./pages/MasterDataPage/MasterDataPage";
import CreateTicketPage from "./pages/StockTicket/CreateTicketPage";
import StockTicketListPage from "./pages/StockTicket/StockTicketListPage";
import SupplierPage from "./pages/SupplierPage/SupplierPage";
import CustomerPage from "./pages/CustomerPage/CustomerPage";
import SupplierDetailPage from "./pages/SupplierDetailPage/SupplierDetailPage";
import DashboardPage from "./pages/Dashboard/DashboardPage";
import EmployeePage from "./pages/EmployeePage/EmployeePage";
import AcceptInvitePage from "./pages/LoginPage/AcceptInvitePage";
import ProfilePage from "./pages/ProfilePage/ProfilePage";
import LocationPage from "./pages/LocationPage/LocationPage";

// Component bảo vệ Route: Nếu chưa login thì đá về trang Login ngay
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return null; // Hoặc một cái Loading Spinner
  if (!user) return <Navigate to="/login" replace />;

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LocationProvider>
          <Routes>
            {/* Route Đăng nhập (Công khai) */}
            <Route path="/login" element={<LoginPage />} />

            <Route path="/auth/accept-invite" element={<AcceptInvitePage />} />
            {/* 3. QUAN TRỌNG: Bọc MainLayout bằng ProtectedRoute */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <MainLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/products" replace />} />
              <Route path="products" element={<ProductPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/stock-tickets" element={<StockTicketListPage />} />
              <Route
                path="/stock-tickets/create"
                element={<CreateTicketPage />}
              />
              <Route path="/master-data" element={<MasterDataPage />} />
              <Route path="/suppliers" element={<SupplierPage />} />
              <Route path="/suppliers/:id" element={<SupplierDetailPage />} />
              <Route path="/customers" element={<CustomerPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/employees" element={<EmployeePage />} />
              <Route path="/locations" element={<LocationPage />} />
            </Route>
          </Routes>
        </LocationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
