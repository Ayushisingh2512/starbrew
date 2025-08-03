'use client';

import { useRef, useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';

export default function Home() {
  const aboutRef = useRef(null);
  const productsRef = useRef(null);
  const contactRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! We will get back to you soon.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <main className="bg-[#F3F0E7] text-[#2E2E2E]">

      {/* ✅ Responsive Navbar */}
      <nav className="bg-[#1E3932] text-white sticky top-0 z-50 px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <img src="/starbrew-logo.jpg" alt="Starbrew Logo" className="h-10 w-10 rounded-full" />
            <h1 className="text-xl font-bold sm:text-2xl">Starbrew</h1>
          </div>

          {/* Hamburger menu for mobile */}
          <div className="sm:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
            </button>
          </div>

          {/* Desktop menu */}
          <div className="hidden sm:flex space-x-6">
            <button onClick={() => scrollTo(aboutRef)}>About</button>
            <button onClick={() => scrollTo(productsRef)}>Products</button>
            <button onClick={() => scrollTo(contactRef)}>Contact</button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <div className="sm:hidden mt-4 space-y-2 text-center">
            <button onClick={() => { scrollTo(aboutRef); setMenuOpen(false); }} className="block w-full">About</button>
            <button onClick={() => { scrollTo(productsRef); setMenuOpen(false); }} className="block w-full">Products</button>
            <button onClick={() => { scrollTo(contactRef); setMenuOpen(false); }} className="block w-full">Contact</button>
          </div>
        )}
      </nav>

      {/* ✅ Hero Section */}
      <section className="px-6 py-16 text-center">
        <h2 className="text-3xl sm:text-5xl font-bold mb-4">Welcome to Starbrew</h2>
        <p className="text-base sm:text-lg max-w-xl mx-auto">
          A modern rebranding of Starbucks, powered by AI and fueled by flavor.
        </p>
      </section>

      {/* ✅ About Section */}
      <section ref={aboutRef} className="px-6 py-16 bg-white text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">About Us</h2>
        <p className="max-w-3xl text-base sm:text-lg leading-relaxed mx-auto">
          Starbrew is your AI-powered café companion. We blend innovation with tradition to serve meaningful moments through every cup.
        </p>
      </section>

      {/* ✅ Products Section */}
      <section ref={productsRef} className="px-6 py-16 bg-[#F3F0E7] text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-[#1E3932]">Our Beverages</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            { name: 'Caramel Macchiato', price: '₹280', image: '/caramel.png' },
            { name: 'Vanilla Cold Brew', price: '₹240', image: '/vanilla.png' },
            { name: 'Espresso', price: '₹190', image: '/espresso.png' },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow">
              <img src={item.image} alt={item.name} className="h-40 w-full object-contain mb-4" />
              <h3 className="text-xl font-semibold">{item.name}</h3>
              <p>{item.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ Contact Section */}
      <section ref={contactRef} className="px-6 py-16 bg-white text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">Contact Us</h2>
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4 bg-[#F9F9F9] p-4 sm:p-6 rounded-xl shadow text-sm sm:text-base">
          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded"
            required
          />
          <textarea
            name="message"
            placeholder="Message..."
            rows="4"
            value={form.message}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded"
            required
          />
          <button className="bg-[#D4A373] text-white px-4 py-2 rounded hover:bg-[#c6905f]">Send</button>
        </form>
      </section>

      {/* ✅ Footer */}
      <footer className="bg-[#1E3932] text-white text-center py-8 mt-20 px-4">
        <div className="mb-4">
          <p className="text-lg font-semibold">Follow us</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="#"><FaInstagram size={20} /></a>
            <a href="#"><FaFacebookF size={20} /></a>
            <a href="#"><FaTwitter size={20} /></a>
          </div>
        </div>
        <p className="text-sm mt-4">© {new Date().getFullYear()} Starbrew. All rights reserved.</p>
      </footer>
    </main>
  );
}