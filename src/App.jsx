import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import EducationExperience from './sections/EducationExperience';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import './App.css';
export default function App() {
  return (
    <div className="bg-slate-950 font-sans antialiased text-slate-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <EducationExperience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}