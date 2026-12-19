import {
  FiLayout,
  FiLayers,
  FiGlobe,
  FiTool,
  FiDatabase,
  FiCheckCircle,
} from "react-icons/fi";

const skills = [
  {
    key: "frontend",
    label: "Frontend Development",
    icon: FiLayout,
    items: [
      "React.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Tailwind CSS",
      "Material UI",
    ],
  },
  {
    key: "react-concepts",
    label: "React Concepts",
    icon: FiLayers,
    items: [
      "Functional Components",
      "Reusable Components",
      "React Hooks",
      "Props",
      "State Management",
      "React Router & Redux (Basic / Learning)",
    ],
  },
  {
    key: "apis",
    label: "API Integration",
    icon: FiGlobe,
    items: ["REST API", "JSON", "Fetch API"],
  },
  {
    key: "tools-deployment",
    label: "Tools & Deployment",
    icon: FiTool,
    items: [
      "Git",
      "GitHub",
      "Chrome DevTools",
      "npm",
      "Vite",
      "cPanel",
      "Web Server Deployment",
      "Vercel",
    ],
  },
  {
    key: "basic",
    label: "Basic Knowledge",
    icon: FiDatabase,
    items: ["SQL", "MySQL", "PHP"],
  },
  {
    key: "testing",
    label: "Software Testing",
    icon: FiCheckCircle,
    items: [
      "Functional Testing",
      "Regression Testing",
      "Robot Framework",
      "Python",
    ],
  },
];

export default skills;
