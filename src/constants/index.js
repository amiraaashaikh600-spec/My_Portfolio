import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  threejs,
  tripguide,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Javascript Developer",
    icon: mobile,
  },
  {
    title: "Next.js",
    icon: backend,
  },
  {
    title: "React",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  // {
  //   name: "Redux Toolkit",
  //   icon: redux,
  // },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  // {
  //   name: "MongoDB",
  //   icon: mongodb,
  // },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  // {
  //   name: "docker",
  //   icon: docker,
  // },
];

const experiences = [
  {
    title: "React.js Developer",
    icon: starbucks,
    iconBg: "#383E56",
    date: "Provided on netlify , Vercel , GitHub Pages",
    points: [
      "Built reusable and responsive UI components using React.js",
      "Managed component state and props for dynamic user interfaces",
      "Implemented smooth animations and transitions for better UX",
      "Organized projects with clean folder structure and reusable logic",
    ],
  },
  {
    title: "Next.js Developer",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "Provided on netlify , Vercel , GitHub Pages",
    points: [
      "Developed modern web applications using Next.js",
      "Implemented routing and page-based architecture",
      "Optimized performance using built-in Next.js features",
      "Built responsive layouts using Tailwind CSS"
    ],
  },
  {
    title: "Web Developer",
    icon: shopify,
    iconBg: "#383E56",
    date: "Provided on netlify , Vercel , GitHub Pages",
    points: [
      "Designed and developed responsive websites using HTML, CSS, and JavaScript",

      "Converted UI designs into functional web pages",

      "Ensured cross-browser compatibility and mobile responsiveness",

      "Focused on clean UI, accessibility, and performance"
    ],
  },
  {
    title: "JavaScript Developer",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "Provided on netlify , Vercel , GitHub Pages",
    points: [
      "Built interactive features using modern JavaScript (ES6+)",
      "Worked with events, DOM manipulation, and basic logic handling",
      "Improved website interactivity and user experience",
      "Wrote clean, readable, and maintainable JavaScript code"
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: " Food",
    description:
      "A food website that offers a variety of delicious recipes, cooking tips, and meal ideas to inspire food enthusiasts of all levels. Whether you're a beginner or a seasoned chef, our website provides easy-to-follow recipies.",
    tags: [
      {
        name: "HTML5",
        color: "blue-text-gradient",
      },
     // {
      //   name: "mongodb",
      //   color: "green-text-gradient",
      // },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "http://amiraaashaikh600-spec.github.io/Food-Web/",
  },
  {
    name: "Rejouice",
    description:
      "We are a digital brand accelerator. We deign, develop, and scale market-defining brands by unlocking their hidden potential. Choose full cash compensation or offset up to 50% of our fees for equity in your company. ",
    tags: [
      {
        name: "Javascript",
        color: "blue-text-gradient",
      },
     // {
      //   name: "css",
      //   color: "pink-text-gradient",
      // },
    ],
    image: jobit,
    source_code_link: "https://amiraaashaikh600-spec.github.io/Rejouice/",
  },
  {
    name: "Edusity",
    description:
      "A next.js-based educational platform that offers a wide range of courses, interactive learning materials, and collaborative features to enhance the learning experience for students and educators alike.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      // {
      //   name: "supabase",
      //   color: "green-text-gradient",
      // },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://edusity-omega-one.vercel.app/",
  },
];

export { services, technologies, experiences, testimonials, projects };