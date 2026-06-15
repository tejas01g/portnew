import { motion } from 'framer-motion';
import { Download, FileText, CheckCircle } from 'lucide-react';

export default function Resume() {
  return (
    <section id="resume" className="py-24 relative overflow-hidden z-10">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold font-orbitron text-white tracking-wider uppercase">
            Curriculum <span className="text-electric-blue text-glow">Vitae</span>
          </h2>
          <div className="h-1 w-20 bg-electric-blue rounded-full mt-3 shadow-[0_0_8px_#00f0ff]" />
        </div>

        {/* Resume Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glassmorphism p-8 md:p-12 rounded-3xl border border-white/5 hover:border-electric-blue/20 transition-all duration-300 shadow-glass flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group"
        >
          {/* Decorative Back Light */}
          <div className="absolute -right-20 -top-20 w-48 h-48 bg-electric-blue/10 rounded-full blur-3xl -z-10 group-hover:bg-electric-blue/15 transition-all duration-500" />

          {/* Left Block: Icon & Info */}
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="w-16 h-16 rounded-2xl bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center text-electric-blue shrink-0 group-hover:scale-105 transition-transform duration-300">
              <FileText className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-orbitron text-white tracking-wide uppercase">
                Tejasvi Garg — Resume
              </h3>
              <p className="text-slate-400 text-sm mt-1 font-light max-w-md">
                Download my comprehensive CV summarizing my mobile development experiences, academic credentials, research contributions, and engineering skills.
              </p>
              
              {/* Quick info list */}
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4 text-[11px] font-mono text-slate-500 justify-center md:justify-start">
                <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-electric-blue" /> React Native</span>
                <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-electric-blue" /> Expo & Android SDK</span>
                <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-electric-blue" /> AI Integrations</span>
              </div>
            </div>
          </div>

          {/* Right Block: Action Button */}
          <div className="shrink-0 w-full md:w-auto">
            <a
              href="#"
              download="Tejasvi_Garg_Resume.pdf"
              onClick={() => {
                // Since it is a placeholder, print log if clicked.
                console.log('Resume download clicked (placeholder link).');
              }}
              className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-electric-blue to-electric-glow text-navy-950 font-bold rounded-xl shadow-glass-glow hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 duration-300 font-orbitron uppercase text-sm hover-trigger"
            >
              <Download className="w-4.5 h-4.5" />
              Download Resume
            </a>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
