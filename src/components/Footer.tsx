import { Terminal } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5 bg-navy-950 relative overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        
        {/* Brand Copyright */}
        <div className="flex items-center space-x-2 text-sm text-slate-500 font-mono">
          <Terminal className="w-4 h-4 text-electric-blue" />
          <span>&copy; {currentYear} Tejasvi Garg. All rights reserved.</span>
        </div>

        {/* Tech Tagline */}
        <p className="text-xs text-slate-600 font-mono">
          Built with <span className="text-slate-400">React + Vite + Tailwind</span> &amp; <span className="text-electric-blue">Antigravity AI</span>
        </p>

      </div>
    </footer>
  );
}
