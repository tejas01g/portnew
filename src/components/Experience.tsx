import { motion } from 'framer-motion';
import { Calendar, Briefcase, GraduationCap, FileText } from 'lucide-react';

interface TimelineItem {
  title: string;
  subtitle: string;
  date: string;
  description: string;
  icon: React.ReactNode;
}

const timelineItems: TimelineItem[] = [
  {
    title: 'React Native Developer',
    subtitle: 'Vimovi Global Tech Pvt. Ltd. (Full-Time)',
    date: 'July 2025 - Present',
    description: 'Developing high-quality production applications in the project management space. Built clean onboarding routes, secure authorization flows, invite systems with deep-link navigation, and multi-threaded background synchronization.',
    icon: <Briefcase className="w-5 h-5 text-electric-blue" />
  },
  {
    title: 'SGAI Systems Research',
    subtitle: 'Co-Author (Collaborating with Vishaka Sharma)',
    date: 'October 2025 - Present',
    description: 'Co-authoring a research paper exploring Scalable General AI (SGAI) systems. Investigating distributed intelligence frameworks, parallel cognitive pipelines, low-latency API orchestrations, and prompt routing efficiency.',
    icon: <FileText className="w-5 h-5 text-purple-400" />
  },
  {
    title: 'Master of Computer Applications (MCA)',
    subtitle: 'SRM University (Graduate 2026)',
    date: '2024 - 2026',
    description: 'Focusing on advanced computer science topics, distributed systems, mobile design patterns, and cloud operations. Maintaining a strong academic record while actively engineering production-grade systems.',
    icon: <GraduationCap className="w-5 h-5 text-emerald-400" />
  }
];

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: (index: number) => ({
      opacity: 0,
      x: index % 2 === 0 ? -40 : 40,
      y: 20
    }),
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const }
    }
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold font-orbitron text-white tracking-wider uppercase">
            Experience & <span className="text-electric-blue text-glow">Timeline</span>
          </h2>
          <div className="h-1 w-20 bg-electric-blue rounded-full mt-3 shadow-[0_0_8px_#00f0ff]" />
        </div>

        {/* Timeline container */}
        <div className="relative mt-12">
          {/* Vertical Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-electric-blue/50 via-purple-500/30 to-transparent -translate-x-1/2" />

          {/* Timeline Nodes */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-12"
          >
            {timelineItems.map((item, idx) => (
              <motion.div
                key={idx}
                custom={idx}
                variants={itemVariants}
                className={`relative flex flex-col md:flex-row items-stretch ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot in the center */}
                <div className="absolute left-4 md:left-1/2 timeline-dot flex items-center justify-center w-8 h-8 rounded-full bg-navy-950 border border-electric-blue/40 shadow-glass z-10">
                  <div className="absolute inset-0.5 rounded-full bg-electric-blue/10 animate-ping duration-1000" />
                  {item.icon}
                </div>

                {/* Left/Right Card Spacer */}
                <div className="hidden md:block w-1/2" />

                {/* Main Card Content */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                  <div className="glassmorphism p-6 rounded-2xl border border-white/5 hover:border-electric-blue/20 transition-all duration-300 relative group shadow-glass hover:shadow-card-glow text-left">
                    {/* Glowing Pointer */}
                    <div
                      className={`hidden md:block absolute top-6 w-3 h-3 bg-navy-900 border-l border-b border-white/5 rotate-45 z-0 ${
                        idx % 2 === 0 ? '-left-1.5 border-r border-t border-l-0 border-b-0' : '-right-1.5'
                      }`}
                    />

                    {/* Date Tag */}
                    <div className="flex items-center space-x-1.5 text-xs text-electric-blue font-mono mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.date}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold font-orbitron text-white tracking-wide uppercase">
                      {item.title}
                    </h3>

                    {/* Subtitle */}
                    <h4 className="text-sm font-semibold text-slate-300 font-sans mt-0.5">
                      {item.subtitle}
                    </h4>

                    {/* Description */}
                    <p className="text-slate-400 text-xs md:text-sm mt-3 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
