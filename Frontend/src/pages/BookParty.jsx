import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createBooking } from "../services/api";
import { getProfile } from "../services/profileApi";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function BookParty() {
  const navigate = useNavigate();
  const today = new Date();

  const [profile, setProfile] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    persons: "",
    bookingDate: today,
    bookingTime: "",
    decoration: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔥 Load Restaurant Profile
  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (formData.persons < 1) {
      setError("Number of guests must be at least 1");
      setLoading(false);
      return;
    }

    try {
      await createBooking({
        ...formData,
        bookingType: "party",
      });

      navigate("/success");
    } catch {
      setError("Booking failed. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar profile={profile} />

      <div className="flex flex-col items-center pt-28 px-6">
        <h2 className="text-3xl text-yellow-500 mb-10">
          Host Your Party at{" "}
          <span className="text-white">
            {profile?.restaurantName || "Aurum"}
          </span>
        </h2>

        {error && (
          <div className="bg-red-600 p-3 rounded mb-4 w-full max-w-lg text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="form-card w-full max-w-lg space-y-5">

          <input
            type="text"
            placeholder="Your Name"
            required
            className="form-input"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <input
            type="text"
            placeholder="Phone Number"
            required
            className="form-input"
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            className="form-input"
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />

          <input
            type="number"
            placeholder="Number of Guests"
            min="1"
            required
            className="form-input"
            onWheel={(e) => e.target.blur()}
            onChange={(e) => {
              const value = e.target.value;
              if (value === "") {
                setFormData({ ...formData, persons: "" });
                return;
              }
              const num = Number(value);
              if (num >= 1) {
                setFormData({ ...formData, persons: num });
              }
            }}
          />

          <DatePicker
            selected={formData.bookingDate}
            onChange={(date) => setFormData({ ...formData, bookingDate: date })}
            minDate={today}
            dateFormat="dd-MM-yyyy"
            wrapperClassName="w-full"
            className="form-input w-full"
            dayClassName={(date) => {
              const day = date.getDay();
              return day === 0 || day === 6 ? "weekend-day" : undefined;
            }}
          />

          <select
            required
            className="form-input"
            onChange={(e) => setFormData({ ...formData, bookingTime: e.target.value })}
          >
            <option value="">Select Time Slot</option>
            {[
              "09:00 AM","10:00 AM","11:00 AM","12:00 PM",
              "01:00 PM","02:00 PM","03:00 PM","04:00 PM",
              "05:00 PM","06:00 PM","07:00 PM","08:00 PM",
              "09:00 PM","10:00 PM"
            ].map((slot) => (
              <option key={slot}>{slot}</option>
            ))}
          </select>

          <div className="flex items-center gap-2 text-sm text-gray-300">
            <input
              type="checkbox"
              onChange={(e) =>
                setFormData({ ...formData, decoration: e.target.checked })
              }
            />
            <label>Include Premium Decorations</label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-500 text-black py-3 rounded-md font-medium hover:bg-yellow-600 transition"
          >
            {loading ? "Booking..." : "Book Party"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default BookParty;