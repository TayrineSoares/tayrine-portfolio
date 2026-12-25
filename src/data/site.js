// Shared, one-off copy: nav, hero, the printed ticket, and contact details.

export const nav = [
  { label: "My story", href: "#story" },
  { label: "Projects", href: "#projects" },
  { label: "Community", href: "#community" },
  { label: "My fridge", href: "#about" },
  { label: "Say hi", href: "#hello" },
];

export const hero = {
  heading: [
    "I’m Tayrine, a ",
    { text: "full-stack", type: "nowrap" },
    " software engineer in Toronto.",
  ],
  intro: [
    "I ask ",
    { text: "a lot of questions", type: "underline" },
    ", understand the problem, and design the solution before I write any code.",
  ],
  paragraphs: [
    "Before tech, I worked in civil engineering and hospitality. That shaped how I work today: structured, calm, and focused on solving real problems. I bring that to everything I build, with usability, scalability and clean architecture in mind.",
  ],
  currentRole: [
    "Right now I’m at ",
    {
      text: "MyKitchenOps",
      type: "link",
      href: "https://www.mykitchenops.com/",
      target: "_blank",
      rel: "noreferrer",
      className: "font-bold",
    },
    ", building software for restaurant kitchens.",
  ],
  coFounderNote: [
    {
      type: "highlightWrap",
      text: [
        "I joined as an intern and became a ",
        { text: "co-founder", type: "nowrap" },
        " within a year.",
      ],
    },
  ],
  links: [
    { label: "See what I’ve made", href: "#projects" },
    { label: "How I got here", href: "#story" },
  ],
};

export const ticket = {
  location: "Toronto",
  date: "Dec 2026",
  photo: { src: "/Tayrine_Soares_3.jpg", alt: "Tayrine smiling with her arms crossed" },
  lines: [
    { text: "1 Software engineer", weight: "bold" },
    { text: "add product mindset", indent: true, emphasis: true },
    { text: "add Rising Star award", indent: true, emphasis: true },
    { text: "1 Cook", weight: "bold" },
    { text: "upgrade to supervisor", indent: true },
    { text: "1 Civil engineer", weight: "bold" },
    { text: "made in Brazil", indent: true },
  ],
  footer: "All together, please.",
};

export const fridgeDoor = {
  heading: "On my fridge door",
  body: [
    { text: "I’m curious by nature and I love seeing the world from different angles, so my free time goes to food, travel and photography. I’m also learning how to swim, which at my age is both humbling and fun. And when I’m not making apps, I help my husband make " },
    {
      text: "his cocktail videos",
      type: "link",
      href: "https://www.instagram.com/jrincanada/",
      className: "font-bold text-text",
    },
    { text: ": 40+ drinks so far." },
  ],
};

export const contact = {
  email: "tayrinecristina@hotmail.com",
  linkedin: "https://www.linkedin.com/in/tayrine-soares",
  github: "https://github.com/TayrineSoares",
  resume: "/Tayrine_Soares_Resume.pdf",
};

export const footer = {
  heading: "Come say hi",
  body: "Tell me about a project, a job, or the best thing you ate this week.",
  copyright: "© 2026 Tayrine Soares, Toronto",
};
