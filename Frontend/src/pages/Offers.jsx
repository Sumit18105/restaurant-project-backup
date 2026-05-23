import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import { getProfile } from "../services/profileApi";

function Offers() {
  const [offers, setOffers] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOffers();
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await getProfile();
      setProfile(data);
    } catch {}
  };

  const fetchOffers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/offers");
      setOffers(res.data);
    } catch {
      setError("Unable to load offers.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar profile={profile} />

      <div className="max-w-6xl mx-auto px-6 py-20">

        <h2 className="text-4xl font-semibold mb-12 text-center text-yellow-500">
          Exclusive Offers at{" "}
          <span className="text-white">
            {profile?.restaurantName || "Aurum"}
          </span>
        </h2>

        {loading && (
          <div className="flex justify-center items-center h-40">
            <div className="w-10 h-10 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {error && (
          <p className="text-center text-red-500">{error}</p>
        )}

        {!loading && offers.length === 0 && !error && (
          <p className="text-center text-gray-400">
            No offers available at the moment.
          </p>
        )}

        <div className="grid md:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <div
              key={offer._id}
              className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-gray-800 shadow-lg hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-3 text-yellow-500">
                {offer.title}
              </h3>

              <p className="text-gray-400 mb-4">
                {offer.description}
              </p>

              <div className="flex justify-between items-center">
                <span className="text-yellow-500 font-semibold text-sm">
                  Active Offer
                </span>

                <span className="text-sm text-gray-500">
                  Valid till{" "}
                  {new Date(offer.validTill).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Offers;