import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 text-center py-8 border-t border-slate-900 text-base">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* Branding/Copyright Statement */}
        <div>
          <p>© {currentYear} <span className="text-teal-400 font-medium">Jonathan George Blaize Purification</span>. All Rights Reserved.</p>
        </div>

        {/* Small Quick-Links for Footer Social Presence */}
        <div className="flex space-x-5 text-2xl">
          <a href="https://github.com/GeorgeBlaize" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors duration-200">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/jonathan-george-blaize-purification-5780341b2/" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors duration-200">
            <FaLinkedin />
          </a>
          <a href="https://x.com/blaize_geo75489" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors duration-200">
            <FaXTwitter />
          </a>
          <a href="https://www.facebook.com/george.blaize25" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-colors duration-200">
            <FaFacebook />
          </a>
        </div>

      </div>
    </footer>
  );
}
