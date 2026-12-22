import { NavLink } from "react-router-dom";
import { Github, Instagram, ArrowUpRight, AudioWaveform } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-white/10 pt-20 pb-10 px-6 md:px-12 relative">
      {/* Bottom Border Integrated - ensures it stays at the top of the footer */}
      <div className="absolute top-0 left-0 right-0 h-[0.5rem] bg-black pointer-events-none" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Section */}
          <div className="space-y-6">
            <h2 className="text-3xl font-display tracking-tighter">Fin.</h2>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              You have reached the bottom of the site.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/50">Navigation</h4>
            <ul className="space-y-3">
              {["About", "Projects", "Gallery", "Journal", "Links"].map((label) => (
                <li key={label}>
                  <NavLink to={`/${label.toLowerCase()}`} className="text-sm text-white/60 hover:text-white transition-colors flex items-center gap-2 group">
                    {label} <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/50">Connect</h4>
            <div className="flex flex-wrap gap-4">
              {[
                { icon: Instagram, label: "Instagram", url: "https://instagram.com/wylify" },
                { icon: AudioWaveform, label: "Soundcloud", url: "https://soundcloud.com/wylify" },
                { icon: Github, label: "GitHub", url: "https://github.com/wylify" },
              ].map((social) => (
                <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-full hover:bg-white hover:text-obsidian transition-all">
                  <social.icon size={18} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-white/50">Say Hello</h4>
            <a href="https://instagram.com/wylify" target="_blank" rel="noopener noreferrer" className="text-xl font-display hover:text-brutal-red transition-colors flex items-center gap-2 group">
              @wylify <ArrowUpRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6 relative">
          <div className="text-[10px] font-mono uppercase tracking-widest text-white/50">
            © 2026 Filip Cernak. All Rights Reserved.
          </div>
          <div className="flex gap-8 text-[10px] font-mono uppercase tracking-widest text-white/50">
            <NavLink to="/privacy" className="hover:text-white transition-colors">Privacy Policy</NavLink>
            <NavLink to="/terms" className="hover:text-white transition-colors">Terms of Service</NavLink>
          </div>
          
          {/* Grainy Gradient Merge */}
          <div className="absolute -bottom-10 left-0 right-0 h-10 bg-gradient-to-t from-brutal-red to-transparent opacity-20 pointer-events-none grain" />
        </div>
      </div>
    </footer>
  );
}
