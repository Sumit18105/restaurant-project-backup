import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { getProfile } from "../services/profileApi";

function BookTable() {
  const navigate = useNavigate();
  const today = new Date();

  const [profile, setProfile] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    persons: "",
    date: today,
    time: "",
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
      setError("Number of persons must be at least 1");
      setLoading(false);
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/bookings", {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        persons: Number(formData.persons),
        bookingType: "table",
        decoration: false,
        bookingDate: formData.date,
        bookingTime: formData.time,
      });

      navigate("/success");
    } catch (err) {
      setError(err.response?.data?.message || "❌ Booking failed");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar profile={profile} />

      <div className="flex flex-col items-center pt-28 px-6">
        <h2 className="text-3xl text-yellow-500 mb-10">
          Book a Table at{" "}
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
            placeholder="Number of Persons"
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
            selected={formData.date}
            onChange={(date) => setFormData({ ...formData, date })}
            minDate={today}
            dateFormat="dd-MM-yyyy"
            wrapperClassName="w-full"
            className="form-input w-full"
            popperPlacement="bottom"
            dayClassName={(date) => {
              const day = date.getDay();
              return day === 0 || day === 6 ? "weekend-day" : undefined;
            }}
          />

          <select
            required
            className="form-input"
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-500 text-black py-3 rounded-md font-medium hover:bg-yellow-600 transition"
          >
            {loading ? "Processing..." : "Reserve Now"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default BookTable;