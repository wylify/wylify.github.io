import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { photos } from "../data/photos";
import { projects } from "../data/projects";

interface Tag {
  id: string;
  label: string; // "01"
  short: string; // "Ph"
  title: string; // "Photography"
  subtitle: string; // "ART"
}

const tags: Tag[] = [
  { id: "photography", label: "01", short: "Ph", title: "Photography", subtitle: "ART" },
  { id: "travels", label: "02", short: "Tr", title: "Travels", subtitle: "MEMORIES" },
  { id: "projects", label: "03", short: "Pr", title: "Projects", subtitle: "WORK" },
  { id: "journal", label: "04", short: "Jo", title: "Journal", subtitle: "THOUGHTS" },
  { id: "experiments", label: "05", short: "Ex", title: "Experiments", subtitle: "RESEARCH" },
];

const rawImages = [
  ...photos,
  ...projects.map((p) => ({ id: p.id, tagId: "projects", url: p.image, title: p.title })),
];
const usedTags = tags.filter((t) => rawImages.some((img) => img.tagId === t.id));

export default function Gallery() {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredTags = useMemo(() => {
    if (!activeTag) return usedTags;
    return usedTags.filter(t => t.id === activeTag);
  }, [activeTag]);

  const allFilteredImages = useMemo(() => {
    if (!activeTag) return rawImages;
    return rawImages.filter(img => img.tagId === activeTag);
  }, [activeTag]);

  const handleImageClick = (imgId: string) => {
    const index = allFilteredImages.findIndex(img => img.id === imgId);
    if (index !== -1) setLightboxIndex(index);
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % allFilteredImages.length);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + allFilteredImages.length) % allFilteredImages.length);
    }
  };

  const handleClose = () => setLightboxIndex(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, allFilteredImages.length]);

  return (
    <div className="px-4 md:px-12 pt-32 pb-20 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-display tracking-tighter">GALLERY.</h1>
          <p className="text-white/60 font-mono uppercase tracking-widest text-xs">Curated visual studies / 2026</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 pb-4 border-b border-white/5">
          <button 
            onClick={() => setActiveTag(null)}
            className={`px-4 py-2 text-[10px] font-mono uppercase tracking-widest border transition-all ${!activeTag ? 'bg-white text-obsidian border-white' : 'border-white/10 text-white/60 hover:border-white/30 hover:text-white'}`}
          >
            All
          </button>
          {usedTags.map(tag => (
            <button 
              key={tag.id}
              onClick={() => setActiveTag(tag.id)}
              className={`px-4 py-2 text-[10px] font-mono uppercase tracking-widest border transition-all ${activeTag === tag.id ? 'bg-white text-obsidian border-white' : 'border-white/10 text-white/60 hover:border-white/30 hover:text-white'}`}
            >
              {tag.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 xl:grid-cols-12 items-start border-t border-l border-white/10">
        {filteredTags.map((tag) => {
          const tagImages = rawImages.filter(img => img.tagId === tag.id);
          const imageCount = tagImages.length;
          
          const totalOccupied = 2 + imageCount;
          const totalSlots = Math.ceil(totalOccupied / 3) * 3;
          const emptySlotsCount = totalSlots - totalOccupied;

          return (
            <div key={tag.id} className="col-span-3 grid grid-cols-3 border-white/10">
              {/* Tag Header: Spans 2 squares */}
              <div className="col-span-2 bg-obsidian border-b border-r border-white/10 p-6 md:p-6 flex flex-col justify-between group overflow-hidden">
                <span className="text-[12px] font-mono text-white/55 uppercase tracking-widest leading-none">{tag.label}</span>
                <div>
                  <h2 className="text-xl md:text-xl lg:text-xl xl:text-xl font-display tracking-tighter leading-[0.8] text-white group-hover:text-brutal-red transition-colors uppercase">
                    {tag.title}
                  </h2>
                  <p className="text-[10px] font-mono uppercase tracking-[0.4em] text-white/50 mt-2">{tag.subtitle}</p>
                </div>
              </div>

              {/* Tag Images */}
              {tagImages.map((img) => (
                <div 
                  key={img.id}
                  className="aspect-square border-b border-r border-white/10 overflow-hidden cursor-pointer group"
                  onClick={() => handleImageClick(img.id)}
                >
                  <img 
                    src={img.url} 
                    alt={img.title}
                    className="w-full h-full object-cover block group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}

              {/* Empty Fillers to complete the 3-column group grid */}
              {Array.from({ length: emptySlotsCount }).map((_, i) => (
                <div 
                  key={`empty-${i}`} 
                  className="aspect-square border-b border-r border-white/10"
                />
              ))}
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-obsidian/95 flex items-center justify-center p-6 md:p-12"
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <motion.img 
                key={allFilteredImages[lightboxIndex].id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                src={allFilteredImages[lightboxIndex].url} 
                alt={allFilteredImages[lightboxIndex].title} 
                className="max-w-full max-h-full object-contain"
                referrerPolicy="no-referrer"
              />
              
              <button 
                className="absolute top-4 right-4 md:top-10 md:right-10 text-white hover:text-brutal-red transition-colors z-[110] bg-black/20 rounded-full p-2"
                onClick={handleClose}
              >
                <X size={32} />
              </button>
              
              <div className="absolute top-1/2 left-0 md:left-4 -translate-y-1/2">
                <button 
                  className="p-4 hover:text-brutal-red transition-colors text-white/50"
                  onClick={handlePrev}
                >
                  <ChevronLeft size={48} />
                </button>
              </div>
              <div className="absolute top-1/2 right-0 md:right-4 -translate-y-1/2">
                <button 
                  className="p-4 hover:text-brutal-red transition-colors text-white/50"
                  onClick={handleNext}
                >
                  <ChevronRight size={48} />
                </button>
              </div>
              
              <div className="absolute bottom-8 left-0 right-0 text-center space-y-2">
                <h4 className="text-xl font-display tracking-tighter text-white">{allFilteredImages[lightboxIndex].title}</h4>
                <div className="inline-block px-3 py-1 bg-white/10 text-[10px] font-mono uppercase tracking-[0.2em] text-white/60">
                  {tags.find(t => t.id === allFilteredImages[lightboxIndex].tagId)?.title}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
