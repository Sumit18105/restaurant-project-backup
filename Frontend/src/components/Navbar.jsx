import { useNavigate } from "react-router-dom";
import Contact from "./Contact";


function Navbar({ profile }) {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 
                    backdrop-blur-xl bg-gradient-to-r 
                    from-black/70 via-black/40 to-black/70 
                    border-b border-white/10">

      <div className="flex justify-between items-center px-12 py-5">

        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-serif text-yellow-500 cursor-pointer tracking-wide"
        >
          {profile?.restaurantName || "Aurum"}
        </h1>

        <div className="flex items-center gap-10 text-gray-300">

          <button onClick={() => navigate("/")} className="hover:text-white transition">
            Home
          </button>

          <button onClick={() => navigate("/offers")} className="hover:text-white transition">
            Offers
          </button>

          <button onClick={() => navigate("./Contact")} className="hover:text-white transition">
            Contact
          </button>

          <button
            onClick={() => navigate("/book-table")}
            className="gold-btn px-6 py-2"
          >
            Reserve
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;