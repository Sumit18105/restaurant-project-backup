import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../../components/AdminLayout";

function OffersAdmin() {
  const [offers, setOffers] = useState([]);
  const [view, setView] = useState("active");
  const [search, setSearch] = useState("");

  const [newOffer, setNewOffer] = useState({
    title: "",
    description: "",
    validTill: "",
  });

  const token = localStorage.getItem("token");

  const fetchOffers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/offers");
      setOffers(res.data);
    } catch {
      console.log("Error loading offers");
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  const addOffer = async () => {
    if (!newOffer.title || !newOffer.description || !newOffer.validTill) return;

    try {
      await axios.post(
        "http://localhost:5000/api/offers",
        newOffer,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setNewOffer({ title: "", description: "", validTill: "" });
      fetchOffers();
    } catch {
      console.log("Add failed");
    }
  };

  const deleteOffer = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/offers/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchOffers();
    } catch {
      console.log("Delete failed");
    }
  };

  const today = new Date();

  const active = offers.filter(o => new Date(o.validTill) >= today);
  const expired = offers.filter(o => new Date(o.validTill) < today);

  const list = (view === "active" ? active : expired).filter(
    (o) => o.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout title="Offers">

      {/* ADD OFFER */}
      <div className="bg-[#0e1420] p-6 rounded-xl mb-8">
        <h3 className="text-lg text-yellow-500 mb-4">Add New Offer</h3>

        <div className="grid md:grid-cols-3 gap-4">

          <input
            placeholder="Title"
            value={newOffer.title}
            onChange={(e) => setNewOffer({...newOffer, title:e.target.value})}
            className="bg-black/40 p-3 rounded"
          />

          <input
            placeholder="Description"
            value={newOffer.description}
            onChange={(e) => setNewOffer({...newOffer, description:e.target.value})}
            className="bg-black/40 p-3 rounded"
          />

          <input
            type="date"
            value={newOffer.validTill}
            onChange={(e) => setNewOffer({...newOffer, validTill:e.target.value})}
            className="bg-black/40 p-3 rounded"
          />

        </div>

        <button
          onClick={addOffer}
          className="mt-4 bg-yellow-500 text-black px-6 py-2 rounded"
        >
          Add Offer
        </button>
      </div>

      {/* SEARCH + TOGGLE */}
      <div className="flex justify-between mb-6">

        <input
          placeholder="Search offers..."
          onChange={(e)=>setSearch(e.target.value)}
          className="bg-[#0e1420] px-4 py-2 rounded"
        />

        <div className="flex gap-3">
          <Toggle label="Active" active={view==="active"} onClick={()=>setView("active")} />
          <Toggle label="Expired" active={view==="expired"} onClick={()=>setView("expired")} />
        </div>

      </div>

      {/* TABLE */}
      <div className="bg-[#0e1420] rounded-xl overflow-hidden border border-white/5">

        <table className="w-full text-left">

          <thead className="bg-black/40 text-gray-400">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Description</th>
              <th className="p-4">Valid Till</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody>

            {list.length === 0 && (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-500">
                  No offers found
                </td>
              </tr>
            )}

            {list.map((o)=>(
              <tr key={o._id} className="border-t border-white/5 hover:bg-white/5">

                <td className="p-4">{o.title}</td>
                <td className="p-4">{o.description}</td>
                <td className="p-4">
                  {new Date(o.validTill).toLocaleDateString()}
                </td>

                <td className="p-4">
                  {new Date(o.validTill) >= today ? (
                    <span className="text-green-400">Active</span>
                  ) : (
                    <span className="text-red-400">Expired</span>
                  )}
                </td>

                <td className="p-4 text-right">
                  <button
                    onClick={()=>deleteOffer(o._id)}
                    className="bg-red-500 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </AdminLayout>
  );
}

export default OffersAdmin;


function Toggle({label, active, onClick}) {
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