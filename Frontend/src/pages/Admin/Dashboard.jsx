import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../../components/AdminLayout";

function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [view, setView] = useState("requests");
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");

  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/bookings",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBookings(res.data);
    } catch {
      console.log("Error fetching bookings");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/admin/bookings/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchBookings();
    } catch {
      console.log("Update failed");
    }
  };

  const today = new Date().toDateString();

  const todaysBookings = bookings.filter(
    (b) => new Date(b.bookingDate).toDateString() === today
  );

  const requests = todaysBookings.filter((b) => b.status === "Pending");
  const confirmed = todaysBookings.filter((b) => b.status === "Confirmed");
  const completed = todaysBookings.filter((b) => b.status === "Completed");

  const applySearch = (list) =>
    list.filter(
      (b) =>
        b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.phone.includes(search)
    );

  const getCurrentList = () => {
    if (view === "requests") return applySearch(requests);
    if (view === "booked") return applySearch(confirmed);
    return applySearch(completed);
  };

  const list = getCurrentList();

  return (
    <AdminLayout title="Dashboard">

      {/* SUMMARY */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Summary title="Today" count={todaysBookings.length} />
        <Summary title="Pending" count={requests.length} />
        <Summary title="Confirmed" count={confirmed.length} />
      </div>

      {/* SEARCH + TOGGLE */}
      <div className="flex flex-wrap gap-4 justify-between mb-6">

        <input
          type="text"
          placeholder="Search name / phone..."
          className="bg-[#0e1420] px-4 py-2 rounded-lg outline-none w-full md:w-72"
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex gap-3">
          <ToggleBtn label="Requests" active={view==="requests"} onClick={()=>setView("requests")} />
          <ToggleBtn label="Booked" active={view==="booked"} onClick={()=>setView("booked")} />
          <ToggleBtn label="Completed" active={view==="completed"} onClick={()=>setView("completed")} />
        </div>

      </div>

      {/* TABLE */}
      <div className="bg-[#0e1420] rounded-xl overflow-hidden border border-white/5">

        <table className="w-full text-left">
          <thead className="bg-black/40 text-gray-400 text-sm">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Type</th>
              <th className="p-4">Time</th>
              <th className="p-4">Guests</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody>

            {list.length === 0 && (
              <tr>
                <td colSpan="7" className="p-6 text-center text-gray-500">
                  No bookings found
                </td>
              </tr>
            )}

            {list.map((b) => (
              <tr key={b._id} className="border-t border-white/5 hover:bg-white/5">

                <td className="p-4 font-medium">{b.name}</td>
                <td className="p-4">{b.phone}</td>
                <td className="p-4 capitalize">{b.bookingType}</td>
                <td className="p-4">{b.bookingTime}</td>
                <td className="p-4">{b.persons}</td>

                <td className="p-4">
                  <StatusBadge status={b.status} />
                </td>

                <td className="p-4 text-right space-x-2">

                  {view === "requests" && (
                    <>
                      <button
                        onClick={() => updateStatus(b._id, "Confirmed")}
                        className="px-3 py-1 bg-green-500 rounded text-sm"
                      >
                        Accept
                      </button>

                      <button
                        onClick={() => updateStatus(b._id, "Cancelled")}
                        className="px-3 py-1 bg-red-500 rounded text-sm"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {view === "booked" && (
                    <button
                      onClick={() => updateStatus(b._id, "Completed")}
                      className="px-3 py-1 bg-blue-500 rounded text-sm"
                    >
                      Complete
                    </button>
                  )}

                </td>

              </tr>
            ))}

          </tbody>
        </table>

      </div>

    </AdminLayout>
  );
}

export default Dashboard;


// ================== SMALL COMPONENTS ==================

function Summary({ title, count }) {
  return (
    <div className="bg-[#0e1420] p-6 rounded-xl">
      <h3 className="text-gray-400">{title}</h3>
      <p className="text-3xl font-bold text-yellow-500">{count}</p>
    </div>
  );
}

function ToggleBtn({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-2 rounded-full ${
        active ? "bg-yellow-500 text-black" : "bg-[#0e1420]"
      }`}
    >
      {label}
    </button>
  );
}

function StatusBadge({ status }) {
  const color =
    status === "Pending"
      ? "bg-yellow-500/20 text-yellow-400"
      : status === "Confirmed"
      ? "bg-green-500/20 text-green-400"
      : "bg-blue-500/20 text-blue-400";

  return (
    <span className={`px-3 py-1 rounded-full text-xs ${color}`}>
      {status}
    </span>
  );
}