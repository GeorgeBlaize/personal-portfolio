export default function EducationExperience() {
  return (
    <section id="education" className="py-20 bg-slate-900 text-white px-4">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
        
        {/* Education Block */}
        <div>
          <h2 className="text-2xl font-bold border-b-2 border-teal-400 pb-2 mb-6">Educational Qualification</h2>
          <div className="relative border-l-2 border-slate-700 pl-6 space-y-8">
            <div className="relative">
              <span className="absolute -left-[31px] bg-teal-400 w-4 h-4 rounded-full mt-1.5"></span>
              <h3 className="text-lg font-bold">B.Sc. in Computer Science & Engineering</h3>
              <p className="text-sm text-slate-400">United International University | 2020 - 2020</p>
              <p className="text-slate-300 mt-2 text-sm">Focusing on modern software architecture, algorithms, and secure full stack engineering methodologies.</p>
            </div>
            {/* You can add more education milestones here */}
          </div>
        </div>

        {/* Experience Block */}
        <div>
          <h2 className="text-2xl font-bold border-b-2 border-teal-400 pb-2 mb-6">Professional Experience</h2>
          <div className="relative border-l-2 border-slate-700 pl-6 space-y-8">
            <div className="relative">
              <span className="absolute -left-[31px] bg-teal-400 w-4 h-4 rounded-full mt-1.5"></span>
              <h3 className="text-lg font-bold">Junior Web Developer (Intern)</h3>
              <p className="text-sm text-slate-400">Tech Solutions Inc. | 6 Months (2025)</p>
              <p className="text-slate-300 mt-2 text-sm">Maintained frontend interfaces, integrated custom RESTful architectures, and addressed modular pixel optimization tasks.</p>
            </div>
            {/* If no experience, you can change the text to: "Fresh Graduate / Open to Opportunities" */}
          </div>
        </div>

      </div>
    </section>
  );
}