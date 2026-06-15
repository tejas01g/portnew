import { motion } from 'framer-motion';
import { Award, BookOpen, Smartphone, ShieldCheck, GraduationCap } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const }
    }
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold font-orbitron text-white tracking-wider uppercase">
            About <span className="text-electric-blue text-glow">Me</span>
          </h2>
          <div className="h-1 w-20 bg-electric-blue rounded-full mt-3 shadow-[0_0_8px_#00f0ff]" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Description Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <h3 className="text-2xl font-semibold font-orbitron text-slate-200">
              Developing Native Mobile Experiences Coupled with AI
            </h3>
            
            <p className="text-slate-400 leading-relaxed font-light text-base md:text-lg">
              I am a dedicated React Native Developer with hands-on experience shipping real-world apps to Google Play. Currently, I hold a full-time position at <strong className="text-white">Vimovi Global Tech Pvt. Ltd.</strong> while pursuing my <strong className="text-white">MCA (2026) at SRM University</strong>.
            </p>

            <p className="text-slate-400 leading-relaxed font-light text-base md:text-lg">
              My expertise centers around the mobile ecosystem, leveraging Expo, Firebase, Firestore, Cloud Functions, and deep integrations with cutting-edge Large Language Models (LLMs) like Gemini and Groq APIs. I love bridging mobile performance with intelligent reasoning capabilities to build products that users love.
            </p>

            <div className="p-4 bg-indigo-950/20 border border-indigo-500/20 rounded-2xl flex items-start space-x-4">
              <BookOpen className="text-indigo-400 w-8 h-8 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-white font-orbitron text-sm uppercase tracking-wide">
                  SGAI Research Work
                </h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  I am currently co-authoring a research paper titled <strong>"Scalable General AI (SGAI) Systems"</strong> with Vishaka Sharma. The study investigates distributed reasoning engines and low-latency API orchestrations.
                </p>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed font-light text-base md:text-lg">
              Beyond engineering, I create content on YouTube (<strong className="text-white">@tejasviyt</strong>) focused on dev tutorials and product builds, establishing a personal brand as an open-source advocate and developer.
            </p>
          </motion.div>

          {/* Right Highlights Cards Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"
          >
            <motion.div
              variants={cardVariants}
              className="glassmorphism p-6 rounded-2xl flex flex-col items-center text-center hover:border-electric-blue/30 transition-all group hover:shadow-card-glow"
            >
              <Smartphone className="w-8 h-8 text-electric-blue mb-3 group-hover:scale-110 transition-transform" />
              <h4 className="text-3xl font-extrabold font-orbitron text-white">Production</h4>
              <p className="text-xs font-semibold text-electric-blue uppercase tracking-widest mt-1">Apps Shipped</p>
              <p className="text-xs text-slate-500 mt-2">Active on Google Play Store</p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="glassmorphism p-6 rounded-2xl flex flex-col items-center text-center hover:border-electric-blue/30 transition-all group hover:shadow-card-glow"
            >
              <Award className="w-8 h-8 text-electric-blue mb-3 group-hover:scale-110 transition-transform" />
              <h4 className="text-3xl font-extrabold font-orbitron text-white">Full-Time</h4>
              <p className="text-xs font-semibold text-electric-blue uppercase tracking-widest mt-1">Vimovi Tech</p>
              <p className="text-xs text-slate-500 mt-2">React Native Development</p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="glassmorphism p-6 rounded-2xl flex flex-col items-center text-center hover:border-electric-blue/30 transition-all group hover:shadow-card-glow"
            >
              <GraduationCap className="w-8 h-8 text-electric-blue mb-3 group-hover:scale-110 transition-transform" />
              <h4 className="text-3xl font-extrabold font-orbitron text-white">MCA 2026</h4>
              <p className="text-xs font-semibold text-electric-blue uppercase tracking-widest mt-1">SRM Graduate</p>
              <p className="text-xs text-slate-500 mt-2">Academic Excellence</p>
            </motion.div>

            <motion.div
              variants={cardVariants}
              className="glassmorphism p-6 rounded-2xl flex flex-col items-center text-center hover:border-electric-blue/30 transition-all group hover:shadow-card-glow"
            >
              <ShieldCheck className="w-8 h-8 text-electric-blue mb-3 group-hover:scale-110 transition-transform" />
              <h4 className="text-3xl font-extrabold font-orbitron text-white">SGAI</h4>
              <p className="text-xs font-semibold text-electric-blue uppercase tracking-widest mt-1">AI Co-author</p>
              <p className="text-xs text-slate-500 mt-2">Distributed Intelligent Systems</p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
