import { FaGraduationCap } from 'react-icons/fa';

export default function Education() {
  return (
    <section id="education" className="py-20 bg-slate-900 text-white px-4">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center border-b-4 border-teal-400 w-fit mx-auto pb-2 mb-12">
          Educational Qualification
        </h2>

        <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-8 hover:border-teal-400/40 transition-colors duration-200 flex gap-6">
          <div className="w-12 h-12 flex-shrink-0 rounded-full bg-teal-400/10 border border-teal-400/30 flex items-center justify-center text-teal-400 text-xl">
            <FaGraduationCap />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">B.Sc. in Computer Science & Engineering</h3>
            <p className="text-sm text-teal-400/80 mt-1">United International University | 2020 - 2025</p>
            <p className="text-slate-400 mt-3 leading-relaxed">
              Focused on modern software architecture, algorithms, and secure full stack engineering methodologies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
