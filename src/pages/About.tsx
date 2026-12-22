import { motion } from "motion/react";
import { photos } from "../data/photos";

export default function About() {
  return (
    <div className="px-6 md:px-12 pt-32 pb-20 space-y-32">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-12">
          <h1 className="text-6xl md:text-9xl font-display tracking-tighter leading-none">
            ABOUT <br />
            <span className="text-outline">FILIP.</span>
          </h1>
          <div className="max-w-md space-y-8">
            <p className="text-2xl text-white font-medium leading-tight">
              A personal space for photography, projects and memories.
            </p>
            <p className="text-sm text-white/60 leading-relaxed">
              Designed and built outside of the large platforms, with full control over the content.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div className="space-y-1">
                <p className="text-[10px] font-mono uppercase tracking-widest text-white/50">Location</p>
                <p className="text-sm">London, UK</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-mono uppercase tracking-widest text-white/50">Since</p>
                <p className="text-sm">2024</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-[3/4] overflow-hidden border border-white/10"
          >
            <img 
              src={photos[0].url} 
              alt={photos[0].title} 
              className="w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 pt-32 border-t border-white/10">
        {[
          { title: "Photography", desc: "Images from the streets and from travels." },
          { title: "Projects", desc: "Apps, games and tools built for the browser." },
          { title: "Journal", desc: "Notes on design, technology and travel." },
        ].map((service, i) => (
          <div key={i} className="space-y-4">
            <span className="text-[10px] font-mono text-brutal-red uppercase tracking-widest">0{i + 1}</span>
            <h3 className="text-3xl font-display">{service.title}</h3>
            <p className="text-sm text-white/60 leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
