import { useState } from 'react';
import { FaEnvelope, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

const EMAIL = 'jpurification25@gmail.com';
const PHONE_DISPLAY = '+880 1758081762';
const PHONE_TEL = '+8801758081762';
const WHATSAPP_NUMBER = '8801758081762';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-20 bg-slate-900 text-white px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center border-b-4 border-teal-400 w-fit mx-auto pb-2 mb-12">Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Direct Channels */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold mb-4 text-teal-400">Contact Details</h3>
            <div className="flex items-center gap-4 text-slate-300">
              <div className="bg-slate-800 p-3 rounded-full text-teal-400"><FaEnvelope /></div>
              <div>
                <p className="text-xs text-slate-500">Email Address</p>
                <a href={`mailto:${EMAIL}`} className="hover:underline">{EMAIL}</a>
              </div>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <div className="bg-slate-800 p-3 rounded-full text-teal-400"><FaPhoneAlt /></div>
              <div>
                <p className="text-xs text-slate-500">Phone Line</p>
                <a href={`tel:${PHONE_TEL}`} className="hover:underline">{PHONE_DISPLAY}</a>
              </div>
            </div>
            <div className="flex items-center gap-4 text-slate-300">
              <div className="bg-slate-800 p-3 rounded-full text-teal-400"><FaWhatsapp /></div>
              <div>
                <p className="text-xs text-slate-500">WhatsApp</p>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="hover:underline">Chat on WhatsApp</a>
              </div>
            </div>
          </div>

          {/* Contact Input Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-white focus:outline-none focus:border-teal-400"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-white focus:outline-none focus:border-teal-400"
              required
            />
            <textarea
              name="message"
              placeholder="Message Details"
              rows="4"
              value={form.message}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-white focus:outline-none focus:border-teal-400"
              required
            ></textarea>
            <button type="submit" className="w-full bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold py-3 rounded transition-colors duration-200">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
