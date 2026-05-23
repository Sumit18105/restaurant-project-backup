import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProfile } from "../services/profileApi";
import Navbar from "../components/Navbar";

function BookingSuccess() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-[#0b0f16] text-white flex flex-col">
      
      <Navbar profile={profile} />

      <div className="flex flex-col items-center justify-center flex-1 text-center px-6">

        <div className="w-24 h-24 flex items-center justify-center rounded-full bg-yellow-500/10 border border-yellow-500/30 shadow-[0_0_40px_rgba(234,179,8,0.3)] mb-8">
          <svg
            className="w-12 h-12 text-yellow-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-5xl font-serif mb-6">
          Reservation Confirmed
        </h1>

        <p className="text-gray-400 max-w-xl mb-10">
          Thank you for choosing{" "}
          <span className="text-yellow-500">
            {profile?.restaurantName || "Aurum"}
          </span>.
          <br />
          A confirmation has been recorded successfully.
          <br />
          We look forward to welcoming you.
        </p>

        <button
          onClick={() => navigate("/")}
          className="px-10 py-4 rounded-full font-semibold text-black bg-gradient-to-r from-yellow-400 to-yellow-600 hover:scale-105 transition"
        >
          Back to Home
        </button>

      </div>
    </div>
  );
}

export default BookingSuccess;