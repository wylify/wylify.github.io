export interface Photo {
  id: string;
  url: string;
  title: string;
  tagId: "photography" | "travels" | "projects" | "journal" | "experiments";
}

// Add new photos here. Categories without any photos are hidden in the gallery.
export const photos: Photo[] = [
  {
    id: "ph-1",
    tagId: "photography",
    url: "https://res.cloudinary.com/dwdjqhjs4/image/upload/v1777184682/2026-02-20_15-09-58_u2ye8z.jpg",
    title: "Shibuya, 2026",
  },
];
