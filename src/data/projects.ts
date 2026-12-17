export type Project = { id: string; title: string; category: string; description: string; tools: string[]; image: string };
export const categories = ["Logo Design","Branding","Business Card","Presentation","Poster Design","Social Media Design","Web Design","UI/UX Design"];
// Add/edit/remove real projects here. Images go in public/images/projects/.
export const projects: Project[] = [
  { id: "growblow-logo", title: "GrowBlow Logo", category: "Logo Design",
    description: "Gold-on-black logo mark and wordmark with a leaf detail. (Confirm this is your own/approved work before publishing.)",
    tools: ["Adobe Illustrator"], image: "/images/projects/growblow-logo.png" },
];
