import { FaRocket, FaLaptopCode, FaPalette } from 'react-icons/fa';

const aboutCards = [
  {
    icon: FaRocket,
    title: 'My Programming Journey',
    text: "I started web development out of pure curiosity, writing small, quirky scripts before realizing the vast power of creating scalable, beautiful client experiences. Over time, that curiosity evolved into building complex architectures with modern technology stacks.",
  },
  {
    icon: FaLaptopCode,
    title: 'The Work I Enjoy',
    text: 'I love bridging the gap between elegant UI design and clean, performant backends. Responsive interfaces, neat components, and optimizing state management flows are what keep me up at night (in a great way!).',
  },
  {
    icon: FaPalette,
    title: 'Beyond the Code',
    text: "When I'm not staring at terminal screens or documentation tables, you can usually find me practicing landscape painting, playing competitive football, or getting lost reading science fiction novels.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-900 text-white px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center border-b-4 border-teal-400 w-fit mx-auto pb-2 mb-16">About Me</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {aboutCards.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="bg-slate-950/60 border border-slate-800 rounded-2xl p-8 hover:border-teal-400/40 transition-colors duration-200"
            >
              <div className="w-12 h-12 rounded-full bg-teal-400/10 border border-teal-400/30 flex items-center justify-center text-teal-400 text-xl mb-6">
                <Icon />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
              <p className="text-slate-400 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
