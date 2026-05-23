import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../../components/AdminLayout";

function Bookings() {

  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");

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

    // Auto refresh at midnight
    const now = new Date();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);

    const timeout = setTimeout(() => {
      fetchBookings();
      setInterval(fetchBookings, 24 * 60 * 60 * 1000);
    }, midnight - now);

    return () => clearTimeout(timeout);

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

  // ================= FILTER =================
  let filtered = bookings;

  if (filter !== "All") {
    filtered = filtered.filter((b) => b.status === filter);
  }

  if (search) {
    filtered = filtered.filter(
      (b) =>
        b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.phone.includes(search)
    );
  }

  if (dateFilter) {
    filtered = filtered.filter(
      (b) =>
        new Date(b.bookingDate).toDateString() ===
        new Date(dateFilter).toDateString()
    );
  }

  // ================= EXPORT =================
  const exportCSV = () => {
    const rows = [
      ["Name", "Phone", "Type", "Date", "Time", "Status"],
      ...filtered.map((b) => [
        b.name,
        b.phone,
        b.bookingType,
        new Date(b.bookingDate).toLocaleDateString(),
        b.bookingTime,
        b.status,
      ]),
    ];

    const csvContent =
      "data:text/csv;charset=utf-8," +
      rows.map((e) => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "bookings.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <AdminLayout title="Bookings">

      {/* DASHBOARD STYLE TOGGLE */}
      <div className="flex flex-wrap gap-4 mb-6 items-center">

        {["All", "Pending", "Confirmed", "Completed"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-6 py-2 rounded-full transition text-sm font-medium
              ${
                filter === status
                  ? "bg-yellow-500 text-black shadow-[0_0_15px_rgba(234,179,8,0.6)]"
                  : "bg-[#0e1420] text-gray-300 hover:bg-yellow-500 hover:text-black"
              }`}
          >
            {status}
          </button>
        ))}

        <input
          type="text"
          placeholder="Search name / phone"
          className="bg-[#0e1420] px-3 py-2 rounded"
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="date"
          className="bg-[#0e1420] px-3 py-2 rounded"
          onChange={(e) => setDateFilter(e.target.value)}
        />

        <button
          onClick={exportCSV}
          className="bg-yellow-500 px-4 py-2 rounded text-black"
        >
          Export CSV
        </button>

      </div>

      {/* TABLE */}
      <div className="bg-[#0e1420] rounded-xl overflow-hidden">

        <table className="w-full text-left">

          <thead className="bg-white/5 text-gray-400 text-sm">
            <tr>
              <th className="p-4">NAME</th>
              <th>PHONE</th>
              <th>TYPE</th>
              <th>DATE</th>
              <th>TIME</th>
              <th>STATUS</th>
              <th>ACTION</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((b) => (
              <tr key={b._id} className="border-t border-white/5">

                <td className="p-4">{b.name}</td>
                <td>{b.phone}</td>

                <td>
                  <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-xs">
                    {b.bookingType}
                  </span>
                </td>

                <td>{new Date(b.bookingDate).toLocaleDateString()}</td>
                <td>{b.bookingTime}</td>

                <td>
                  <span className={`px-3 py-1 rounded-full text-xs
                    ${b.status==="Pending" && "bg-orange-500/20 text-orange-400"}
                    ${b.status==="Confirmed" && "bg-green-500/20 text-green-400"}
                    ${b.status==="Completed" && "bg-blue-500/20 text-blue-400"}
                    ${b.status==="Cancelled" && "bg-red-500/20 text-red-400"}
                  `}>
                    {b.status}
                  </span>
                </td>

                <td>

                  {b.status === "Pending" && (
                    <>
                      <button
                        onClick={() => updateStatus(b._id, "Confirmed")}
                        className="bg-green-500 px-3 py-1 rounded mr-2 text-white"
                      >
                        Confirm
                      </button>

                      <button
                        onClick={() => updateStatus(b._id, "Cancelled")}
                        className="bg-red-500 px-3 py-1 rounded text-white"
                      >
                        Cancel
                      </button>
                    </>
                  )}

                  {b.status === "Confirmed" && (
                    <button
                      onClick={() => updateStatus(b._id, "Completed")}
                      className="bg-blue-500 px-3 py-1 rounded text-white"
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

export default Bookings;