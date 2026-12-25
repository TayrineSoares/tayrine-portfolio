// "I keep showing up" community badges.
// `body` can be a plain string, or an array of parts for inline links:
//   { text } or { text, type: 'link', href }

export const community = [
  {
    id: "volunteer",
    rotate: -1.2,
    flagColor: "#c21f33",
    label: "volunteer",
    title: "3 events in 2026",
    body: "Hack Canada at the Self Learners booth, then the Side Project Showcase and Summer Soirée with SOMOS Latinx in Tech.",
  },
  {
    id: "always-learning",
    rotate: 0.9,
    flagColor: "#1c39b0",
    label: "always learning",
    title: "15 events and workshops in 2026",
    body: "TechTO, SOMOS, Cursor, Toronto Tech Week and more. I’ve met great people there, and some of them are now part of my life.",
  },
  {
    id: "supporter",
    rotate: -0.8,
    flagColor: "#ffe45c",
    label: "supporter",
    title: "Career changers and women in tech",
    body: [
      { text: "I know how big that first step feels. If you’re taking it, " },
      { text: "reach out", type: "link", href: "#hello" },
      { text: ". I’d be happy to chat." },
    ],
  },
];
