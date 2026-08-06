import { useState } from 'react';
import { FaEnvelope, FaPhoneAlt, FaWhatsapp, FaPaperPlane } from 'react-icons/fa';

const EMAIL = 'jpurification25@gmail.com';
const PHONE_DISPLAY = '+880 1758081762';
const PHONE_TEL = '+8801758081762';
const WHATSAPP_NUMBER = '8801758081762';

const contactChannels = [
  {
    icon: FaEnvelope,
    label: 'Email Address',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: FaPhoneAlt,
    label: 'Phone Line',
    value: PHONE_DISPLAY,
    href: `tel:${PHONE_TEL}`,
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: 'Chat on WhatsApp',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    external: true,
  },
];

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
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold border-b-4 border-teal-400 w-fit mx-auto pb-2 mb-4">Get In Touch</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Have a project in mind or just want to say hi? I'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Direct Channels */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-8">
            <h3 className="text-lg font-semibold mb-6 text-teal-400">Contact Details</h3>
            <div className="space-y-3">
              {contactChannels.map(({ icon: Icon, label, value, href, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  className="flex items-center gap-4 p-3 -mx-3 rounded-xl hover:bg-slate-800/60 transition-colors duration-200 group"
                >
                  <div className="bg-slate-800 group-hover:bg-teal-400/10 p-3 rounded-full text-teal-400 flex-shrink-0 transition-colors duration-200">
                    <Icon />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">{label}</p>
                    <p className="text-slate-200 group-hover:text-teal-400 transition-colors duration-200 truncate">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Input Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-slate-950/60 border border-slate-800 rounded-2xl p-8 space-y-4 flex flex-col"
          >
            <h3 className="text-lg font-semibold text-teal-400 mb-2">Send a Message</h3>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-teal-400 transition-colors"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-teal-400 transition-colors"
              required
            />
            <textarea
              name="message"
              placeholder="Message Details"
              rows="4"
              value={form.message}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:outline-none focus:border-teal-400 transition-colors flex-grow resize-none"
              required
            ></textarea>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold py-3 rounded-lg transition-colors duration-200"
            >
              <FaPaperPlane className="text-sm" /> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
