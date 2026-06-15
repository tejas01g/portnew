import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Smartphone, Bot, ShieldCheck, Cpu } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut' as const,
      },
    },
  };

  const bubbleVariants = {
    animate: {
      y: [0, -12, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut' as const,
      },
    },
  };

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-28 pb-16 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        {/* Left Intro Text Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col text-left space-y-6"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-2 bg-electric-blue/10 border border-electric-blue/20 rounded-full px-4 py-1.5 w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-electric-blue animate-ping" />
            <span className="text-xs font-semibold uppercase tracking-widest text-electric-blue font-orbitron">
              Ready to Deploy
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-orbitron text-white leading-tight"
          >
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue via-blue-500 to-indigo-500 text-glow">Tejas</span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-xl md:text-2xl font-semibold text-slate-300 flex items-center gap-2"
          >
            <Smartphone className="text-electric-blue w-6 h-6 shrink-0" />
            React Native Developer
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-slate-400 text-base md:text-lg max-w-xl leading-relaxed font-light"
          >
            Building high-performance, AI-powered mobile applications. Full-time developer at <strong>Vimovi Global Tech</strong> & MCA 2026 student at <strong>SRM University</strong>. Co-authoring research on SGAI systems.
          </motion.p>

          {/* Call To Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button
              onClick={() => handleScroll('projects')}
              className="px-6 py-3.5 bg-gradient-to-r from-electric-blue to-electric-glow text-navy-950 font-bold rounded-lg shadow-glass-glow hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] transition-all flex items-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 duration-300 font-orbitron uppercase text-sm hover-trigger"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                handleScroll('resume');
              }}
              className="px-6 py-3.5 bg-navy-800/80 hover:bg-navy-800 text-white font-medium border border-slate-700 hover:border-electric-blue/40 rounded-lg flex items-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0 duration-300 font-orbitron uppercase text-sm hover-trigger"
            >
              Get Resume
              <Download className="w-4 h-4" />
            </a>

            <button
              onClick={() => handleScroll('contact')}
              className="px-6 py-3.5 bg-transparent hover:bg-white/5 text-slate-300 hover:text-white font-medium rounded-lg flex items-center gap-2 transition-all duration-300 font-orbitron uppercase text-sm hover-trigger"
            >
              Contact Me
              <Mail className="w-4 h-4" />
            </button>
          </motion.div>
        </motion.div>

        {/* Right Graphic Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' as const }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Orbital background glow rings */}
          <div className="absolute w-72 h-72 rounded-full bg-electric-blue/10 blur-3xl -z-10" />
          <div className="absolute w-52 h-52 rounded-full bg-indigo-500/10 blur-3xl -z-10" />

          {/* Floating UI Elements */}
          <motion.div
            variants={bubbleVariants}
            animate="animate"
            className="relative w-64 h-[420px] rounded-[36px] p-3 glassmorphism border-electric-blue/20 shadow-glass flex flex-col justify-between overflow-hidden"
          >
            {/* Top Speaker / Camera Bar */}
            <div className="w-24 h-4 bg-navy-950/80 rounded-full mx-auto mb-2 border border-white/5 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
            </div>

            {/* Inner App Mock Interface */}
            <div className="bg-navy-950/80 rounded-[26px] p-3 flex-1 flex flex-col justify-between overflow-hidden border border-white/5 relative">
              {/* Status Bar */}
              <div className="flex justify-between items-center text-[9px] text-slate-500 font-mono mb-2">
                <span>09:41 AM</span>
                <span className="flex items-center gap-1">
                  <Cpu className="w-2.5 h-2.5 text-electric-blue" />
                  <span>5G</span>
                </span>
              </div>

              {/* Chat Interface Mockup */}
              <div className="flex-1 flex flex-col space-y-2 justify-end text-[10px] mb-2 font-sans">
                {/* Bubble 1 */}
                <div className="self-start bg-navy-800/80 text-slate-300 rounded-xl rounded-tl-none p-2 max-w-[85%] border border-white/5">
                  Hey Jarvis! Categorize my last transaction.
                </div>
                {/* Bubble 2 */}
                <div className="self-end bg-electric-blue/10 text-electric-blue rounded-xl rounded-tr-none p-2 max-w-[85%] border border-electric-blue/20">
                  <span className="font-semibold flex items-center gap-1 mb-0.5">
                    <Bot className="w-3 h-3" /> Gemini categorized:
                  </span>
                  ₹1,500 spent on Food (Swiggy)
                </div>
                {/* Streak Badge Alert */}
                <div className="self-center bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-lg py-1 px-2 text-[9px] font-mono text-center flex items-center gap-1.5">
                  <ShieldCheck className="w-3 h-3 text-indigo-400" /> Streak Active: 12 Days!
                </div>
              </div>

              {/* Input Action Bar */}
              <div className="w-full h-8 bg-navy-800/40 border border-white/5 rounded-xl px-2 flex items-center justify-between text-[9px] text-slate-500">
                <span>Ask AI DevBot...</span>
                <div className="w-4 h-4 rounded-full bg-electric-blue/20 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-electric-blue" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Floating Orbiting Badges */}
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' as const }}
            className="absolute top-10 -left-6 bg-navy-900/90 border border-electric-blue/30 rounded-xl p-2.5 backdrop-blur-md shadow-glass flex items-center space-x-2"
          >
            <span className="w-8 h-8 rounded-lg bg-electric-blue/10 flex items-center justify-center font-bold text-electric-blue text-xs font-mono">React</span>
            <div>
              <p className="text-[10px] font-bold text-white uppercase tracking-wider font-orbitron">Native</p>
              <p className="text-[8px] text-slate-400">Production Ready</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' as const, delay: 0.5 }}
            className="absolute bottom-16 -right-6 bg-navy-900/90 border border-indigo-500/30 rounded-xl p-2.5 backdrop-blur-md shadow-glass flex items-center space-x-2"
          >
            <span className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center font-bold text-indigo-400 text-xs font-mono">AI</span>
            <div>
              <p className="text-[10px] font-bold text-white uppercase tracking-wider font-orbitron">SGAI Research</p>
              <p className="text-[8px] text-slate-400">Co-authoring Paper</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
