import { useNavigate } from "react-router-dom";

function Hero({ profile }) {
  const navigate = useNavigate();

  return (
    <section
      className="relative h-screen flex flex-col justify-center items-center text-center pt-24 bg-fixed"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1920')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/75"></div>

      <div className="relative z-10 px-6">
        <p className="tracking-[6px] text-yellow-500 text-sm mb-6">
          FINE DINING EXPERIENCE
        </p>

        <h1 className="text-7xl md:text-8xl font-serif mb-6">
          {profile?.restaurantName || "Aurum"}
        </h1>

        <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-12">
          {profile?.heroSubtitle || "Where every meal becomes a memory."}
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button onClick={() => navigate("/book-table")} className="gold-btn px-10 py-4">
            Book a Table
          </button>

          <button
            onClick={() => navigate("/book-party")}
            className="border border-yellow-500 text-yellow-500 px-8 py-3 rounded-full hover:bg-yellow-500 hover:text-black transition"
          >
            Book a Party
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;