// src/sections/Hero.jsx
import { FaGithub, FaLinkedin, FaFacebook, FaDownload } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import profileImage from '../assets/jgb.png';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen bg-[#050a12] text-white flex items-center pt-24 pb-12 px-6 sm:px-16 md:px-24">
      <div className="max-w-7xl mx-auto w-full flex max-md:flex-col-reverse items-center gap-12">

        {/* Text Elements: first in DOM, so plain row direction (the desktop default)
            puts it on the left; max-md:flex-col-reverse puts it below the photo on mobile. */}
        <div className="w-1/2 max-md:w-full text-left">
          <h1 className="text-5xl sm:text-[64px] font-black tracking-tight leading-[1.1] text-white">
            Hi, I'm <span className="text-[#00df9a] block mt-1">Jonathan George Blaize Purification</span>
          </h1>
          
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00df9a]/30 bg-[#00df9a]/10 text-[#00df9a] text-sm sm:text-base font-semibold tracking-wide">
            Full Stack Developer
          </div>

          {/* Call to Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://drive.google.com/uc?export=download&id=1OIl8QzRnKFRMlS0CSN-KYY1NzflMnaGT"
              download="Jonathan_Purification_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#00df9a] hover:bg-[#00c789] text-[#050a12] font-bold px-7 py-3 rounded-full transition-all duration-300 shadow-md"
            >
              <FaDownload className="text-sm" /> Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-slate-600 hover:border-[#00df9a] text-slate-200 hover:text-[#00df9a] font-bold px-7 py-3 rounded-full transition-all duration-300"
            >
              Let's Talk
            </a>
          </div>

          {/* Social Links Layout */}
          <div className="mt-10 flex space-x-6 text-2xl text-slate-400">
            <a href="https://github.com/GeorgeBlaize" target="_blank" rel="noreferrer" className="hover:text-[#00df9a] transition-colors duration-200"><FaGithub /></a>
            <a href="https://www.linkedin.com/in/jonathan-george-blaize-purification-5780341b2/" target="_blank" rel="noreferrer" className="hover:text-[#00df9a] transition-colors duration-200"><FaLinkedin /></a>
            <a href="https://x.com/blaize_geo75489" target="_blank" rel="noreferrer" className="hover:text-[#00df9a] transition-colors duration-200"><FaXTwitter /></a>
            <a href="https://www.facebook.com/george.blaize25" target="_blank" rel="noreferrer" className="hover:text-[#00df9a] transition-colors duration-200"><FaFacebook /></a>
          </div>
        </div>

        {/* Glowing Ring Wrapper: second in DOM, so it lands on the right at desktop width */}
        <div className="w-1/2 max-md:w-full flex justify-end max-md:justify-center">
          <div className="relative w-64 h-64 sm:w-[380px] sm:h-[380px] md:w-64 md:h-64 lg:w-[380px] lg:h-[380px] shrink-0 rounded-full border-[5px] border-[#00df9a] flex items-center justify-center shadow-[0_0_40px_rgba(0,223,154,0.15)] bg-transparent overflow-hidden">

            {/* Profile Image - Fixed with object-cover and explicit internal rounding */}
            <img
              src={profileImage}
              alt="Jonathan George Blaize Purification"
              className="w-full h-full object-cover object-center rounded-full absolute p-1.5 z-10"
            />

            {/* Inner Ring Text Wrapper (Fallback background text) */}
            <span className="text-slate-300 font-normal text-center px-8 text-sm sm:text-base tracking-wide leading-relaxed">
              Jonathan George Blaize Purification
            </span>

          </div>
        </div>

      </div>
    </section>
  );
}