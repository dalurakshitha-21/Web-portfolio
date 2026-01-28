
import { Skill, Education, Certification, Experience } from './types';

export const SKILLS: Skill[] = [
  { 
    name: "HTML5", 
    category: "Web Layout", 
    color: "orange", 
    imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" 
  },
  { 
    name: "CSS", 
    category: "Styling", 
    color: "blue", 
    imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" 
  },
  { 
    name: "Java", 
    category: "Enterprise", 
    color: "red", 
    imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" 
  },
  { 
    name: "Python", 
    category: "AI & Scripting", 
    color: "yellow", 
    imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" 
  },
  { 
    name: "C#.NET", 
    category: "Applications", 
    color: "purple", 
    imageUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" 
  }
];

export const EDUCATION: Education[] = [
  {
    degree: "Bachelor of Computer Applications",
    institution: "St. Joseph’s University, Bangalore",
    period: "2023 - 2026",
    score: "7.40 / 10"
  },
  {
    degree: "Senior Secondary (XII)",
    institution: "St. Michael’s PU College, Bengaluru",
    period: "2023",
    score: "Commerce"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Artificial Intelligence & Machine Learning",
    organization: "Infosys Springboard",
    date: "Oct 2024",
    imageUrl: "https://picsum.photos/seed/ai-cert/400/300"
  },
  {
    title: "Python Programming & ChatGPT",
    organization: "St. Joseph's University",
    date: "Apr 2024",
    imageUrl: "https://picsum.photos/seed/py-cert/400/300"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Junior Teacher",
    company: "Christ Convent School, Bangalore",
    period: "Jul 2025",
    responsibilities: [
      "Led LKG and Nursery classes independently, managing 20+ young learners.",
      "Taught core subjects using interactive, fun-based activities.",
      "Designed engagement strategies that improved attention spans by 40%."
    ],
    skills: ["Leadership", "Communication", "Management"]
  }
];
