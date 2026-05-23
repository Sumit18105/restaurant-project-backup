import { useEffect, useState } from "react";
import axios from "axios";

function Offers() {
  const [offers, setOffers] = useState([]);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/offers");
      setOffers(res.data);
    } catch (err) {
      console.log("Failed to load offers");
    }
  };

  return (
    <section
      id="offers"
      className="relative py-32 bg-gradient-to-b from-[#0b0f16] via-[#0e1626] to-[#0b0f16]"
    >
      <div className="max-w-7xl mx-auto px-6 text-center">

        <p className="tracking-[6px] text-yellow-500 text-sm mb-4">
          SPECIAL
        </p>

        <h2 className="text-4xl md:text-5xl font-serif mb-16">
          Current Offers
        </h2>

        <div className="flex flex-wrap justify-center gap-10">

          {offers.length === 0 && (
            <p className="text-gray-400 col-span-3">
              No offers available right now.
            </p>
          )}

          {offers.map((offer) => (
            <div
              key={offer._id}
              className="bg-[#111827]/60 backdrop-blur-md border border-white/5 
                         rounded-2xl p-8 text-center transition 
                         hover:-translate-y-2 hover:border-yellow-500/40 duration-500"
            >
              <span className="text-xs bg-yellow-500/10 text-yellow-500 
                               px-4 py-1 rounded-full tracking-wide inline-block">
                {new Date(offer.validTill) > new Date() ? "ACTIVE" : "EXPIRED"}
              </span>

              <h3 className="text-xl font-serif mt-6 mb-4">
                {offer.title}
              </h3>

              <p className="text-gray-400">
                {offer.description}
              </p>

              <p className="text-xs text-gray-500 mt-4">
                Valid till: {new Date(offer.validTill).toLocaleDateString()}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Offers;