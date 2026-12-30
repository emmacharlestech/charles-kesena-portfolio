export const services = [
  {
    icon: "code",
    title: "Frontend Development",
    text: "Turning designs into fast, accessible interfaces with clean, well-structured HTML, CSS and JavaScript.",
  },
  {
    icon: "devices",
    title: "Responsive Websites",
    text: "Layouts that adapt gracefully from large desktop screens to tablets and phones, without losing polish.",
  },
  {
    icon: "pen",
    title: "UI/UX Design",
    text: "Thoughtful layouts, clear hierarchy and intuitive flows, planned around how real people use a page.",
  },
  {
    icon: "refresh",
    title: "Website Redesign",
    text: "Refreshing dated or cluttered websites into modern, easier-to-use experiences that reflect the brand.",
  },
  {
    icon: "rocket",
    title: "Landing Pages",
    text: "Focused, conversion-minded pages for launches, campaigns and waitlists, with a clear call to action.",
  },
];

// Projects. `image` lives in /public/projects. Set `source` to "" to hide the Source Code button,
// and `live` to "" to show "Live site coming soon".
export const projects = [
  {
    name: "Mejortech World",
    category: "Technology company",
    description:
      "Website for a technology company in Asaba offering software, AI, automation and data solutions alongside practical technology education.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/projects/mejortech.webp",
    live: "https://mejortechworld.com/",
    source: "",
  },
  {
    name: "Reign Fashion Empire",
    category: "Fashion brand",
    description:
      "Website for a bespoke fashion house in Asaba, presenting wedding gowns, Aso-Ebi and made-to-measure collections with consultation booking.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/projects/reign.webp",
    live: "https://reignfashionempire.com/",
    source: "https://github.com/emmacharlestech/reignfashion",
  },
  {
    name: "Eliana Spa",
    category: "Beauty & wellness",
    description:
      "Elegant website for a cosmetics and aesthetics studio, showcasing facials, body treatments, lash extensions and curated skincare.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/projects/eliana.webp",
    live: "https://elianaspa.vercel.app/",
    source: "https://github.com/emmacharlestech/elianaspa",
  },
  {
    name: "Oqevira",
    category: "Travel app launch",
    description:
      "Launch site and waitlist for an all-in-one travel app covering flights, hotels, holiday homes, car hire, restaurants, local guides and events.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "/projects/oqevira.webp",
    live: "https://oqevira.vercel.app/",
    source: "https://github.com/emmacharlestech/oqevira",
  },
  {
    name: "Henry's Art",
    category: "Art sales & commissions",
    description:
      "An art sales and custom commissions platform for an artist, with a gallery of original paintings, a shop and commission requests.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    image: "",
    live: "",
    source: "https://github.com/emmacharlestech/henry-s-painting",
  },
];

export const skillGroups = [
  {
    title: "Core languages",
    icon: "code",
    text: "The foundation of every interface I build.",
    skills: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "Design & experience",
    icon: "pen",
    text: "Planning interfaces that feel natural to use.",
    skills: ["UI/UX Design", "Responsive Web Design", "Figma"],
  },
  {
    title: "Workflow & tools",
    icon: "branch",
    text: "Keeping work organised, versioned and shareable.",
    skills: ["Git", "GitHub"],
  },
];

// Experience & education timeline.
// These are placeholders: replace each entry with your real details,
// and set `placeholder: false` once an entry is filled in.
export const timeline = [
  {
    type: "Education",
    title: "Your school or degree",
    org: "Institution name",
    period: "Year – Year",
    text: "A short line about what you studied.",
    placeholder: true,
  },
  {
    type: "Training",
    title: "Frontend development training",
    org: "Training provider",
    period: "Year",
    text: "What the programme covered and what you built.",
    placeholder: true,
  },
  {
    type: "Certificate",
    title: "Certificate name",
    org: "Issuing organisation",
    period: "Year",
    text: "Add a certificate you have earned.",
    placeholder: true,
  },
  {
    type: "Experience",
    title: "Role title",
    org: "Company or freelance",
    period: "Year – Present",
    text: "Describe your responsibilities and the work you delivered.",
    placeholder: true,
  },
];
