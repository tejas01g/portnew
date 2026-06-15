import { motion } from 'framer-motion';
import { Smartphone, Database, BrainCircuit, Wrench, Layers, CheckCircle2 } from 'lucide-react';

interface Skill {
  name: string;
}

interface SkillGroup {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
  accentColor: string;
}

const skillGroups: SkillGroup[] = [
  {
    title: 'Mobile Stack',
    icon: <Smartphone className="w-6 h-6 text-electric-blue" />,
    accentColor: 'border-electric-blue/30 text-electric-blue',
    skills: [
      { name: 'React Native' },
      { name: 'Expo' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'Android Studio' }
    ]
  },
  {
    title: 'Backend & DB',
    icon: <Database className="w-6 h-6 text-purple-400" />,
    accentColor: 'border-purple-500/30 text-purple-400',
    skills: [
      { name: 'Firebase' },
      { name: 'Firestore' },
      { name: 'Cloud Functions' },
      { name: 'Cloud Run' },
      { name: 'REST APIs' }
    ]
  },
  {
    title: 'AI & Machine Learning',
    icon: <BrainCircuit className="w-6 h-6 text-cyan-400" />,
    accentColor: 'border-cyan-500/30 text-cyan-400',
    skills: [
      { name: 'Gemini API' },
      { name: 'Groq API' },
      { name: 'LLaMA Reasoning' },
      { name: 'Whisper Speech' },
      { name: 'AI Integrations' }
    ]
  },
  {
    title: 'Development Tools',
    icon: <Wrench className="w-6 h-6 text-emerald-400" />,
    accentColor: 'border-emerald-500/30 text-emerald-400',
    skills: [
      { name: 'Git & GitHub' },
      { name: 'VS Code' },
      { name: 'Play Console' },
      { name: 'Android SDK' },
      { name: 'Postman' }
    ]
  },
  {
    title: 'Core Integrations',
    icon: <Layers className="w-6 h-6 text-amber-400" />,
    accentColor: 'border-amber-500/30 text-amber-400',
    skills: [
      { name: 'Push Notifications (FCM)' },
      { name: 'Deep Linking' },
      { name: 'OAuth / Authentication' },
      { name: 'Streak System' },
      { name: 'API Parsing' }
    ]
  }
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut' as const
      }
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold font-orbitron text-white tracking-wider uppercase">
            Technical <span className="text-electric-blue text-glow">Skills</span>
          </h2>
          <div className="h-1 w-20 bg-electric-blue rounded-full mt-3 shadow-[0_0_8px_#00f0ff]" />
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillGroups.map((group, gIdx) => (
            <motion.div
              key={gIdx}
              variants={itemVariants}
              className="glassmorphism p-6 rounded-2xl border border-white/5 hover:border-electric-blue/20 transition-all duration-300 relative group flex flex-col justify-between"
            >
              {/* Top Accent line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-transparent group-hover:bg-gradient-to-r group-hover:from-transparent group-hover:via-electric-blue/40 group-hover:to-transparent transition-all rounded-t-2xl" />

              <div>
                {/* Group Title */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2.5 rounded-xl bg-navy-800/60 border border-white/5 group-hover:border-electric-blue/20 transition-all duration-300">
                    {group.icon}
                  </div>
                  <h3 className="text-lg font-bold font-orbitron text-slate-100 uppercase tracking-wide">
                    {group.title}
                  </h3>
                </div>

                {/* Skills tags list */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-navy-950/60 border border-white/5 text-slate-300 text-xs font-mono group-hover:border-white/10 transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-electric-blue/80 shrink-0" />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
