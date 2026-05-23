import { Routes, Route } from "react-router-dom";

// CUSTOMER PAGES
import Home from "./pages/Home";
import BookTable from "./pages/BookTable";
import BookParty from "./pages/BookParty";
import Offers from "./pages/Offers";
import BookingSuccess from "./pages/BookingSuccess";

// ADMIN PAGES
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/Admin/Dashboard";
import Bookings from "./pages/Admin/Bookings";
import OffersAdmin from "./pages/Admin/Offers";
import ProfileAdmin from "./pages/Admin/Profile";

// PROTECTED ROUTE
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

function App() {
  return (
    <Routes>

      {/* ================= CUSTOMER ROUTES ================= */}
      <Route path="/" element={<Home />} />
      <Route path="/book-table" element={<BookTable />} />
      <Route path="/book-party" element={<BookParty />} />
      <Route path="/offers" element={<Offers />} />
      <Route path="/success" element={<BookingSuccess />} />

      {/* ================= ADMIN LOGIN ================= */}
      <Route path="/admin" element={<AdminLogin />} />

      {/* ================= ADMIN PROTECTED ================= */}

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedAdminRoute>
            <Dashboard />
          </ProtectedAdminRoute>
        }
      />

      <Route
        path="/admin/bookings"
        element={
          <ProtectedAdminRoute>
            <Bookings />
          </ProtectedAdminRoute>
        }
      />

      <Route
        path="/admin/offers"
        element={
          <ProtectedAdminRoute>
            <OffersAdmin />
          </ProtectedAdminRoute>
        }
      />

      <Route
        path="/admin/profile"
        element={
          <ProtectedAdminRoute>
            <ProfileAdmin />
          </ProtectedAdminRoute>
        }
      />

    </Routes>
  );
}

export default App;