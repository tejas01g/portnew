import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Send, Github, Linkedin, Youtube, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    // Simulate API dispatch (e.g., Formspree or Email endpoint)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setIsSent(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold font-orbitron text-white tracking-wider uppercase">
            Contact <span className="text-electric-blue text-glow">Me</span>
          </h2>
          <div className="h-1 w-20 bg-electric-blue rounded-full mt-3 shadow-[0_0_8px_#00f0ff]" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Contact Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 text-left space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold font-orbitron text-slate-100 uppercase tracking-wide">
                Let's Talk
              </h3>
              <p className="text-slate-400 text-sm md:text-base mt-3 font-light leading-relaxed">
                Have a mobile app idea, research questions on SGAI, or looking to hire a full-time React Native developer? Drop me a line, and let's construct something impactive.
              </p>
            </div>

            {/* Address & Email Info Cards */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-navy-900/60 border border-white/5 rounded-2xl group hover:border-electric-blue/20 transition-all">
                <div className="w-10 h-10 rounded-xl bg-electric-blue/10 flex items-center justify-center text-electric-blue shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold font-orbitron text-slate-500 uppercase">Location</h4>
                  <p className="text-xs md:text-sm text-slate-300">Hapur / Meerut, Uttar Pradesh, India</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-navy-900/60 border border-white/5 rounded-2xl group hover:border-electric-blue/20 transition-all">
                <div className="w-10 h-10 rounded-xl bg-electric-blue/10 flex items-center justify-center text-electric-blue shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold font-orbitron text-slate-500 uppercase">Email</h4>
                  <a href="mailto:tejasvigarg01@gmail.com" className="text-xs md:text-sm text-slate-300 hover:text-electric-blue transition-colors">
                    tejasvigarg01@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Social Icons Links */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold font-orbitron text-slate-500 uppercase tracking-wider">Follow My Channels</h4>
              <div className="flex items-center space-x-4">
                <a
                  href="https://linkedin.com/in/tejasvigarg"
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-xl bg-navy-900 border border-white/5 hover:border-electric-blue/30 text-slate-400 hover:text-white flex items-center justify-center hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all hover:-translate-y-1 hover-trigger"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/tejas01g"
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-xl bg-navy-900 border border-white/5 hover:border-electric-blue/30 text-slate-400 hover:text-white flex items-center justify-center hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all hover:-translate-y-1 hover-trigger"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com/@tejasviyt"
                  target="_blank"
                  rel="noreferrer"
                  className="w-12 h-12 rounded-xl bg-navy-900 border border-white/5 hover:border-electric-blue/30 text-slate-400 hover:text-white flex items-center justify-center hover:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all hover:-translate-y-1 hover-trigger"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Block: Glassmorphic Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 w-full"
          >
            <div className="glassmorphism p-6 md:p-8 rounded-3xl border border-white/5 hover:border-electric-blue/20 transition-all duration-300 shadow-glass">
              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold font-orbitron text-slate-400 uppercase tracking-widest mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter your name"
                    className="w-full bg-navy-950/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-electric-blue/80 focus:ring-1 focus:ring-electric-blue/80 transition-all"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-bold font-orbitron text-slate-400 uppercase tracking-widest mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Enter your email"
                    className="w-full bg-navy-950/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-electric-blue/80 focus:ring-1 focus:ring-electric-blue/80 transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold font-orbitron text-slate-400 uppercase tracking-widest mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Describe your project, query, or request..."
                    className="w-full bg-navy-950/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-electric-blue/80 focus:ring-1 focus:ring-electric-blue/80 transition-all resize-none"
                  />
                </div>

                {/* Submit Action */}
                <div className="flex flex-col md:flex-row items-center gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-auto px-8 py-3.5 bg-gradient-to-r from-electric-blue to-electric-glow disabled:from-slate-700 disabled:to-slate-800 text-navy-950 font-bold rounded-xl shadow-glass-glow hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] disabled:shadow-none hover-trigger transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 disabled:transform-none active:translate-y-0 duration-300 font-orbitron uppercase text-xs tracking-wider"
                  >
                    {isSubmitting ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>

                  <AnimatePresence>
                    {isSent && (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span>Message dispatched successfully!</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
