function Footer({ profile }) {
  return (
    <footer className="border-t border-white/5 bg-[#0b0f16] py-6 text-center text-gray-500">
      © {new Date().getFullYear()} RS Tech
    </footer>
  );
}

export default Footer;