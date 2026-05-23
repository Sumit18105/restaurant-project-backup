function About({ profile }) {
  return (
    <section id="about" className="relative w-full py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0f16] via-[#0e1626] to-[#0b0f16]"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        
        <div className="flex justify-center lg:justify-start">
          <div className="w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200"
              alt="Restaurant"
              className="w-full h-[500px] object-cover transition duration-700 hover:scale-105"
            />
          </div>
        </div>

        <div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0">
          <p className="tracking-[6px] text-yellow-500 text-sm mb-4">
            OUR STORY
          </p>

          <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
            {profile?.aboutTitle || "A Tradition of Excellence"}
          </h2>

          <div className="w-20 h-[2px] bg-yellow-500 mb-8 shadow-[0_0_10px_#eab308]"></div>

          <div className="text-gray-400 leading-relaxed space-y-6 text-lg">
            <p>
              {profile?.aboutDescription || 
              "Nestled in the heart of the city, we bring together the finest ingredients."}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;