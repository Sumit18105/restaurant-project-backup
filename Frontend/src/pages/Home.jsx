import { useEffect, useState } from "react";
import { getProfile } from "../services/profileApi";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Offers from "../components/Offers";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function Home() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    getProfile()
      .then((data) => setProfile(data))
      .catch((err) => console.log("Profile load failed"));
  }, []);

  return (
    <div className="bg-[#0b0f16] text-white">
      <Navbar profile={profile} />
      <Hero profile={profile} />
      <About profile={profile} />
      <Offers />
      <Contact profile={profile} />
      <Footer profile={profile} />
    </div>
  );
}

export default Home;