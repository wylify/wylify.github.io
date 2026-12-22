export interface Post {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  lead: string;
  // Each section is an optional heading followed by paragraphs.
  sections: { heading?: string; paragraphs: string[] }[];
  quote?: string;
}

// Add new posts here (newest first). The home page and journal page both read this list.
export const posts: Post[] = [
  {
    id: "minimalism-in-digital-age",
    title: "The Future of Minimalism in the Digital Age",
    excerpt: "How transparency and glass-morphic design are shaping the next generation of user interfaces.",
    date: "Oct 24, 2023",
    readTime: "5 min read",
    lead: "Minimalism has always been about more than just \"less.\" It's about the intentionality of what remains.",
    sections: [
      {
        paragraphs: [
          "In the digital landscape, this philosophy is evolving from flat, sterile surfaces to rich, atmospheric environments that leverage depth, transparency, and light.",
        ],
      },
      {
        heading: "The Rise of Glassmorphism",
        paragraphs: [
          "Glassmorphism is the latest evolution of this trend. By using background blurs and semi-transparent layers, we create a sense of physical presence in a digital space. It feels tangible, yet ethereal.",
          "As we look forward, the challenge for designers will be to maintain this level of visual sophistication while ensuring accessibility and performance.",
        ],
      },
    ],
    quote: "Design is not just what it looks like and feels like. Design is how it works.",
  },
];
