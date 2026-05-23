import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../../components/AdminLayout";

function ProfileAdmin() {

  const [profile, setProfile] = useState({
    restaurantName: "",
    heroSubtitle: "",
    aboutTitle: "",
    aboutDescription: "",
    phone: "",
    email: "",
    address: "",
  });

  const [password, setPassword] = useState("");
  const [saved, setSaved] = useState(false);

  const token = localStorage.getItem("token");

  // FETCH PROFILE
  const fetchProfile = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/profile");
      setProfile(res.data);
    } catch {
      console.log("Profile load failed");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // UPDATE PROFILE
  const updateProfile = async () => {
    try {
      await axios.put(
        "http://localhost:5000/api/profile",
        profile,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setSaved(true);
      setTimeout(() => setSaved(false), 2000);

    } catch {
      console.log("Profile update failed");
    }
  };

  // UPDATE PASSWORD
  const updatePassword = async () => {
    if (!password) return;

    try {
      await axios.put(
        "http://localhost:5000/api/admin/password",
        { password },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setPassword("");
      alert("Password Updated");

    } catch {
      alert("Password update failed");
    }
  };

  const handleChange = (field, value) => {
    setProfile({ ...profile, [field]: value });
  };

  return (
    <AdminLayout title="Profile">

      <div className="space-y-10">

        {/* PROFILE TABLE */}
        <div className="bg-[#0e1420] p-6 rounded-xl">

          <h2 className="text-lg text-yellow-500 mb-4">
            Personal Information
          </h2>

          <table className="w-full text-left text-sm">
            <tbody className="space-y-4">

              <Row label="Restaurant Name" value={profile.restaurantName} />
              <Row label="Hero Subtitle" value={profile.heroSubtitle} />
              <Row label="About Title" value={profile.aboutTitle} />
              <Row label="Phone" value={profile.phone} />
              <Row label="Email" value={profile.email} />
              <Row label="Address" value={profile.address} />
              <Row label="About Description" value={profile.aboutDescription} />

            </tbody>
          </table>

        </div>

        {/* EDIT FORM */}
        <div className="bg-[#0e1420] p-6 rounded-xl">

          <h2 className="text-lg text-yellow-500 mb-4">
            Update Details
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <Input label="Restaurant Name" value={profile.restaurantName} onChange={(v)=>handleChange("restaurantName", v)} />
            <Input label="Hero Subtitle" value={profile.heroSubtitle} onChange={(v)=>handleChange("heroSubtitle", v)} />
            <Input label="About Title" value={profile.aboutTitle} onChange={(v)=>handleChange("aboutTitle", v)} />
            <Input label="Phone" value={profile.phone} onChange={(v)=>handleChange("phone", v)} />
            <Input label="Email" value={profile.email} onChange={(v)=>handleChange("email", v)} />
            <Input label="Address" value={profile.address} onChange={(v)=>handleChange("address", v)} />

          </div>

          <div className="mt-4">
            <label className="text-sm text-gray-400">About Description</label>
            <textarea
              value={profile.aboutDescription}
              onChange={(e)=>handleChange("aboutDescription", e.target.value)}
              rows="4"
              className="w-full mt-2 bg-black/40 p-3 rounded"
            />
          </div>

          <button
            onClick={updateProfile}
            className="mt-4 bg-yellow-500 text-black px-6 py-2 rounded"
          >
            Update Profile
          </button>

        </div>

        {/* PASSWORD */}
        <div className="bg-[#0e1420] p-6 rounded-xl">

          <h2 className="text-lg text-yellow-500 mb-4">
            Change Password
          </h2>

          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            className="w-full bg-black/40 p-3 rounded"
          />

          <button
            onClick={updatePassword}
            className="mt-4 bg-yellow-500 text-black px-6 py-2 rounded"
          >
            Update Password
          </button>

        </div>

      </div>

    </AdminLayout>
  );
}

export default ProfileAdmin;

// TABLE ROW
function Row({ label, value }) {
  return (
    <tr className="border-b border-white/5">
      <td className="py-3 text-gray-400">{label}</td>
      <td className="py-3 text-white">{value}</td>
    </tr>
  );
}

// INPUT
function Input({ label, value, onChange }) {
  return (
    <div>
      <label className="text-sm text-gray-400">{label}</label>
      <input
        value={value || ""}
        onChange={(e)=>onChange(e.target.value)}
        className="w-full mt-2 bg-black/40 p-3 rounded"
      />
    </div>
  );
}