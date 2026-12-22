import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { posts } from "../data/journal";
import NotFound from "./NotFound";

export default function JournalPost() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === id);
  if (!post) return <NotFound />;

  return (
    <div className="px-6 md:px-12 pt-32 pb-20 space-y-12">
      <div className="max-w-4xl mx-auto space-y-12">
        <Link to="/journal" className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white/60 hover:text-white transition-colors">
          <ArrowLeft size={14} /> Back to Journal
        </Link>

        <article className="space-y-16">
          <header className="space-y-8">
            <div className="flex items-center gap-6 text-[10px] font-mono uppercase tracking-widest text-white/60">
              <span className="flex items-center gap-2 text-brutal-red"><Calendar size={14} /> {post.date}</span>
              <span className="flex items-center gap-2"><Clock size={14} /> {post.readTime}</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-display tracking-tighter leading-none">{post.title}</h1>
          </header>

          <div className="max-w-2xl mx-auto space-y-8 text-lg text-white/70 leading-relaxed">
            <p className="text-2xl text-white font-medium">{post.lead}</p>
            {post.sections.map((section, i) => (
              <section key={i} className="space-y-8">
                {section.heading && <h2 className="text-4xl font-display text-white pt-8 tracking-tight">{section.heading}</h2>}
                {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
              </section>
            ))}
            {post.quote && (
              <blockquote className="border-l-4 border-brutal-red pl-8 py-4 italic text-white text-2xl font-display tracking-tight">
                "{post.quote}"
              </blockquote>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
