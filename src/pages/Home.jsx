import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import EducationExperience from '../sections/EducationExperience';
import Projects from '../sections/Projects';
import Contact from '../sections/Contact';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <EducationExperience />
      <Projects />
      <Contact />
    </>
  );
}
