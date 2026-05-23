function Contact() {

  const contact = {
    location: "42 Golden Lane, Downtown",
    phone: "+15551234567",
    email: "hello@aurum.com",
    whatsapp: "+15551234567",
    instagram: "https://instagram.com/aurum"
  };

  const openMap = () => {
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.location)}`,
      "_blank"
    );
  };

  const call = () => {
    window.location.href = `tel:${contact.phone}`;
  };

  const email = () => {
    window.location.href = `mailto:${contact.email}`;
  };

  const whatsapp = () => {
    window.open(`https://wa.me/${contact.whatsapp}`, "_blank");
  };

  return (
    <section id="contact" className="py-32 bg-gradient-to-b from-[#0b0f16] via-[#0e1420] to-[#0b0f16] text-center">

      <p className="tracking-[6px] text-yellow-500 text-sm mb-4">
        VISIT US
      </p>

      <h2 className="text-5xl font-serif mb-20">
        Get in Touch
      </h2>

      <div className="flex flex-wrap justify-center gap-16">

        {/* LOCATION */}
        <div onClick={openMap} className="group cursor-pointer flex flex-col items-center">
          <div className="lux-icon">
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/>
  </svg>
</div>
          <p className="text-gray-400 mt-4">Location</p>
          <p className="text-white">{contact.location}</p>
        </div>

        {/* CALL */}
        <div onClick={call} className="group cursor-pointer flex flex-col items-center">
          <div className="lux-icon">
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.028-.967-.272-.099-.47-.148-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.058-.173-.297-.018-.457.13-.605.134-.133.297-.347.446-.52.149-.173.198-.297.297-.495.099-.198.05-.371-.025-.52-.075-.148-.67-1.611-.917-2.207-.242-.579-.487-.5-.67-.51l-.57-.01c-.198 0-.52.074-.792.371-.272.297-1.04 1.016-1.04 2.479 0 1.463 1.065 2.875 1.214 3.074.148.198 2.099 3.2 5.077 4.486.709.306 1.26.489 1.69.626.71.226 1.356.194 1.866.118.57-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
  </svg>
</div>
          <p className="text-gray-400 mt-4">Call</p>
          <p className="text-white">{contact.phone}</p>
        </div>

        {/* EMAIL */}
        <div onClick={email} className="group cursor-pointer flex flex-col items-center">
          <div className="lux-icon">
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M20 4H4a2 2 0 00-2 2v.01l10 6.49 10-6.49V6a2 2 0 00-2-2zm0 4.25l-8 5.2-8-5.2V18a2 2 0 002 2h12a2 2 0 002-2V8.25z"/>
  </svg>
</div>
          <p className="text-gray-400 mt-4">Email</p>
          <p className="text-white">{contact.email}</p>
        </div>

        {/* WHATSAPP */}
        

      </div>

      {/* INSTAGRAM */}
      

    </section>
  );
}

export default Contact;