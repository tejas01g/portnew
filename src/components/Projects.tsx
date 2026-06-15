import { motion } from 'framer-motion';
import { Github, Play, Wallet, Mic, Briefcase, Share2, Award } from 'lucide-react';
import TiltCard from './TiltCard';

interface Project {
  title: string;
  category: string;
  description: string;
  features: string[];
  tech: string[];
  github?: string;
  playStore?: string;
  mockup: React.ReactNode;
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: 'DevSocial',
      category: 'Mobile App / Google Play',
      description: 'A developer-focused social networking app. Users can share posts, check streaks, and chat with an AI coding assistant.',
      features: [
        'Real-time chat & rich link previews',
        'Groq-powered AI DevBot',
        'LeetCode & GitHub badge integration',
        'IST-based daily streak system'
      ],
      tech: ['React Native', 'Expo', 'Firestore', 'Groq API', 'FCM', 'Dev.to API'],
      playStore: 'https://play.google.com/store',
      github: 'https://github.com/tejas01g/DevSocial',
      mockup: (
        <div className="w-full h-32 bg-navy-950/90 rounded-xl border border-white/5 p-2 flex flex-col justify-between overflow-hidden relative font-sans text-[9px]">
          {/* Mock post */}
          <div className="flex items-center space-x-1.5 border-b border-white/5 pb-1">
            <div className="w-4 h-4 rounded-full bg-electric-blue/20 flex items-center justify-center font-bold text-[7px] text-electric-blue">TG</div>
            <div>
              <p className="text-[8px] font-bold text-white leading-none">Tejasvi Garg</p>
              <p className="text-[6px] text-slate-500">2 hrs ago</p>
            </div>
            <div className="ml-auto bg-yellow-500/15 border border-yellow-500/30 rounded px-1 py-0.5 text-[6px] text-yellow-500 flex items-center gap-0.5">
              <Award className="w-2.5 h-2.5" /> LeetCode 100+
            </div>
          </div>
          {/* Post text */}
          <p className="text-slate-400 mt-1 text-[8px] line-clamp-2">Just integrated Groq DevBot in DevSocial! Code streaks are now sync\'d dynamically. ⚡</p>
          {/* Interaction indicators */}
          <div className="flex items-center space-x-3 text-slate-500 text-[7px] mt-1 pt-1 border-t border-white/5">
            <span>❤️ 18 Likes</span>
            <span>💬 4 Comments</span>
          </div>
        </div>
      )
    },
    {
      title: 'AI Expense Tracker',
      category: 'Mobile App / Finance',
      description: 'Smart budgeting application featuring automatic SMS parsing for Indian banks and AI-powered expense categorization.',
      features: [
        'SMS auto-expense detection',
        'Gemini LLM categorization',
        'Monthly isolated Firestore sync',
        'Budget & Wallet monitoring'
      ],
      tech: ['React Native', 'Gemini API', 'Firestore', 'SMS Parser', 'Typescript'],
      github: 'https://github.com/tejas01g/ai-expense-tracker',
      mockup: (
        <div className="w-full h-32 bg-navy-950/90 rounded-xl border border-white/5 p-2 flex flex-col justify-between overflow-hidden relative font-sans text-[9px]">
          {/* Card header */}
          <div className="flex justify-between items-center">
            <span className="text-slate-500 font-mono">June Budget</span>
            <span className="text-emerald-400 font-bold">₹12,450 spent</span>
          </div>
          {/* Transaction item */}
          <div className="bg-navy-900/60 border border-white/5 rounded-lg p-1.5 flex items-center justify-between mt-2">
            <div className="flex items-center space-x-1.5">
              <Wallet className="w-3.5 h-3.5 text-emerald-400" />
              <div>
                <p className="text-[8px] font-bold text-white">HDFC Bank SMS Alert</p>
                <p className="text-[6px] text-slate-500">Auto categorized by Gemini as: Food</p>
              </div>
            </div>
            <span className="text-red-400 font-bold">-₹340</span>
          </div>
          {/* Category Bar */}
          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
            <div className="bg-emerald-400 h-1.5 rounded-full" style={{ width: '68%' }} />
          </div>
        </div>
      )
    },
    {
      title: 'JARVIS / Friday Assistant',
      category: 'Python & Android AI Assistant',
      description: 'An AI-powered voice assistant capable of local speech recognition, reason planning, and desktop operating system automation.',
      features: [
        'Groq Whisper for speech-to-text',
        'LLaMA long-context reasoning',
        'PyAutoGUI operating system automation',
        'Porcupine wake-word detection'
      ],
      tech: ['Python', 'Android SDK', 'Groq Whisper', 'ElevenLabs', 'Porcupine'],
      github: 'https://github.com/tejas01g/jarvis-assistant',
      mockup: (
        <div className="w-full h-32 bg-navy-950/90 rounded-xl border border-white/5 p-2 flex flex-col items-center justify-center overflow-hidden relative font-sans">
          {/* Speech visualizer circle */}
          <div className="relative flex items-center justify-center">
            <div className="absolute w-12 h-12 rounded-full border border-electric-blue/40 animate-ping duration-1000" />
            <div className="absolute w-8 h-8 rounded-full bg-electric-blue/10 border border-electric-blue/30 flex items-center justify-center">
              <Mic className="w-4 h-4 text-electric-blue" />
            </div>
          </div>
          <p className="text-[8px] text-electric-blue font-orbitron mt-5 tracking-widest uppercase animate-pulse">Friday Listening</p>
          <p className="text-[7px] text-slate-500 mt-0.5 italic">"Opening Android Studio..."</p>
        </div>
      )
    },
    {
      title: 'Vimovi Production App',
      category: 'Professional Work / Team Work',
      description: 'Collaborative development on a production-grade enterprise project management and onboarding application.',
      features: [
        'Custom invite & deep-link systems',
        'Dynamic multi-screen React Navigation',
        'Secure token-based auth flow',
        'Real-time task sharing & sync'
      ],
      tech: ['React Native', 'React Navigation', 'TypeScript', 'Deep Linking', 'Redux'],
      mockup: (
        <div className="w-full h-32 bg-navy-950/90 rounded-xl border border-white/5 p-2 flex flex-col justify-between overflow-hidden relative font-sans text-[9px]">
          {/* Dashboard Header */}
          <div className="flex items-center space-x-1.5 border-b border-white/5 pb-1">
            <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
            <span className="font-bold text-white font-orbitron">Vimovi Workspace</span>
          </div>
          {/* Task Progress */}
          <div className="space-y-1.5 my-2">
            <div className="flex justify-between text-[7px] text-slate-400">
              <span>Sprint Onboarding Flow</span>
              <span className="text-indigo-400">Done</span>
            </div>
            <div className="flex justify-between text-[7px] text-slate-400">
              <span>Deep link referral invite</span>
              <span className="text-indigo-400">Done</span>
            </div>
          </div>
          {/* Action trigger */}
          <div className="bg-indigo-500/15 border border-indigo-500/30 rounded py-1 text-center text-[7px] text-indigo-300 font-bold flex items-center justify-center gap-1">
            <Share2 className="w-2.5 h-2.5" /> Share Task Link
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold font-orbitron text-white tracking-wider uppercase">
            Featured <span className="text-electric-blue text-glow">Projects</span>
          </h2>
          <div className="h-1 w-20 bg-electric-blue rounded-full mt-3 shadow-[0_0_8px_#00f0ff]" />
        </div>

        {/* Project Cards Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.5,
                    ease: 'easeOut' as const
                  }
                }
              }}
              className="h-full"
            >
              <TiltCard className="h-full">
              <div className="glassmorphism p-6 rounded-3xl border border-white/5 hover:border-electric-blue/30 transition-all duration-300 flex flex-col justify-between h-full relative group shadow-glass hover:shadow-card-glow text-left">
                
                {/* Visual Accent */}
                <div className="absolute top-0 right-10 w-24 h-[1px] bg-gradient-to-r from-transparent via-electric-blue/40 to-transparent" />

                <div>
                  {/* Category Label */}
                  <span className="text-[10px] font-bold font-orbitron text-electric-blue uppercase tracking-widest bg-electric-blue/10 border border-electric-blue/20 rounded-full px-3 py-1 w-fit block mb-3">
                    {project.category}
                  </span>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold font-orbitron text-white mb-3 tracking-wide">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
                    {project.description}
                  </p>

                  {/* CSS Simulated Mockup */}
                  <div className="mb-6 relative group-hover:scale-[1.01] transition-transform duration-300">
                    <div className="absolute -inset-1 bg-gradient-to-r from-electric-blue/10 to-indigo-500/10 rounded-xl blur opacity-30 group-hover:opacity-60 transition-opacity" />
                    {project.mockup}
                  </div>

                  {/* Key Features Bullet points */}
                  <div className="mb-6 space-y-2">
                    <h4 className="text-xs font-bold font-orbitron text-slate-300 uppercase tracking-wider">Key Elements:</h4>
                    <ul className="text-xs text-slate-400 space-y-1 font-light">
                      {project.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-electric-blue shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-navy-800/80 border border-white/5 text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4 pt-3 border-t border-white/5">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs font-orbitron uppercase tracking-wider text-slate-300 hover:text-white hover:underline transition-colors hover-trigger"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    )}
                    {project.playStore && (
                      <a
                        href={project.playStore}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs font-orbitron uppercase tracking-wider text-electric-blue hover:text-white transition-colors hover-trigger"
                      >
                        <Play className="w-3.5 h-3.5 fill-electric-blue hover:fill-white" />
                        Google Play
                      </a>
                    )}
                    {!project.github && !project.playStore && (
                      <span className="flex items-center gap-1.5 text-xs font-orbitron uppercase tracking-wider text-indigo-400">
                        <Briefcase className="w-3.5 h-3.5" />
                        Vimovi Commercial
                      </span>
                    )}
                  </div>
                </div>

              </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
