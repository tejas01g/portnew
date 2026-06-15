import CanvasBackground from './components/CanvasBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-navy-950 text-slate-100 overflow-x-hidden selection:bg-electric-blue/30 selection:text-white">
      {/* Particle Node Network Canvas Background */}
      <CanvasBackground />

      {/* Floating Spring Mouse Cursor */}
      <CustomCursor />

      {/* Navigation Menu */}
      <Navbar />

      {/* Page Sections layout container */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Resume />
        <Contact />
      </main>

      {/* Footer bar */}
      <Footer />
    </div>
  );
}

export default App;
