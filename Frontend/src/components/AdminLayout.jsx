import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function AdminLayout({ children, title }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/profile");
      setProfile(res.data);
    } catch {
      console.log("Profile fetch failed");
    }
  };

  const menu = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Bookings", path: "/admin/bookings" },
    { name: "Offers", path: "/admin/offers" },
    { name: "Profile", path: "/admin/profile" },
  ];

  return (
    <div className="flex min-h-screen bg-[#0b0f16] text-white">

      {/* Sidebar */}
      <div className="w-64 bg-[#0e1420] border-r border-white/5 p-6 flex flex-col justify-between">

        <div>

          {/* Restaurant Name from DB */}
          <h2 className="text-yellow-500 text-xl font-serif mb-10">
            {profile?.restaurantName || "Aurum"}
          </h2>

          <div className="space-y-3">
            {menu.map((item) => (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`w-full text-left px-4 py-2 rounded-lg transition ${
                  location.pathname === item.path
                    ? "bg-yellow-500 text-black"
                    : "hover:bg-white/5"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={() => {
            localStorage.removeItem("adminToken");
            navigate("/admin");
          }}
          className="text-red-400 hover:text-red-500"
        >
          Logout
        </button>

      </div>

      {/* Main Content */}
      <div className="flex-1">

        {/* Top Header */}
        <div className="flex justify-between items-center px-10 py-6 border-b border-white/5">

          {/* Page Title */}
          <h1 className="text-2xl font-semibold">
            {title}
          </h1>

          {/* Admin Avatar */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-yellow-500 text-black flex items-center justify-center font-bold">
              A
            </div>
            {/* <span>Admin</span> */}
          </div>

        </div>

        {/* Page Content */}
        <div className="p-10">
          {children}
        </div>

      </div>
    </div>
  );
}

export default AdminLayout;