/*
 * Keep this file in step with the current resume. Only list skills, numbers
 * and credentials that a project in projects.ts or a real certificate backs up.
 */
export const profile = {
  name: "Mousam Podder",
  firstName: "Mousam",
  handle: "MousamCodes",
  title: "AI Engineer & Full-Stack Developer",
  tagline: "I build AI-powered products end to end: real-time voice apps, LLM features with validated outputs, and polished web UIs.",
  location: "Konnagar, West Bengal, India",
  email: "mousampodder02@gmail.com",
  phone: "+91-7980610691",
  availability: "Open to Full-Stack, Backend and AI Engineering internships (remote or Kolkata).",
  summary:
    "Computer Science & Engineering student specialising in AI Engineering and Full-Stack Development. Built and deployed a real-time voice AI application end to end: an authenticated Next.js frontend, server actions and API routes, LLM integration with schema-validated outputs, and Firestore persistence, using TypeScript, the Vercel AI SDK and Gemini. Strong foundation in Data Structures & Algorithms, OOP and DBMS. Seeking an internship in Full-Stack, Backend or AI Engineering.",
  resumeUrl: "/Mousam_Podder_Resume.pdf",
  avatar: "https://avatars.githubusercontent.com/u/178002776?v=4",
  socials: {
    github: "https://github.com/MousamCodes",
    linkedin: "https://www.linkedin.com/in/mousampodder",
    x: "https://x.com/Mousam_Learning",
  },
  education: [
    {
      school: "Guru Nanak Institute of Technology, Sodepur",
      degree: "B.Tech in Computer Science & Engineering",
      period: "Aug 2023 – Aug 2027",
      detail: "CGPA 8.6 · Expected graduation Aug 2027",
    },
  ],
  certifications: [
    {
      name: "Supervised Machine Learning: Regression and Classification",
      issuer: "Stanford Online & DeepLearning.AI (Andrew Ng)",
    },
    {
      name: "Python for Everybody Specialization",
      issuer: "University of Michigan (Coursera)",
    },
  ],
  skills: [
    {
      group: "Languages & Core",
      items: ["C++", "Python", "JavaScript", "TypeScript", "Data Structures & Algorithms", "OOP", "DBMS"],
    },
    {
      group: "AI & Machine Learning",
      items: ["TensorFlow", "Keras", "Scikit-Learn", "CNNs", "Gemini API", "Vercel AI SDK", "Schema-constrained LLM output", "RAG", "Embeddings"],
    },
    {
      group: "Frontend",
      items: ["React", "Next.js (App Router, Server Actions)", "Tailwind CSS", "Shadcn UI", "Framer Motion", "Responsive UI"],
    },
    {
      group: "Backend, Data & Cloud",
      items: ["Node.js", "Next.js API Routes", "Firebase Auth & Admin SDK", "Cloud Firestore", "Convex", "Clerk Auth", "REST APIs", "Zod validation", "Vercel"],
    },
    {
      group: "Tools & Workflow",
      items: ["Git & GitHub", "Chrome Extensions (MV3)", "Playwright", "Google Colab"],
    },
  ],
  achievements: [
    { label: "CGPA", value: "8.6", detail: "B.Tech CSE, GNIT (2023–2027)" },
    { label: "Live deployments", value: "5", detail: "Intervo, Goat Note, CNN demo, Edgerunners, this site" },
    { label: "CNN accuracy", value: "78.8%", detail: "5-fold cross-validation, happy vs sad" },
    { label: "Sentiment model", value: "77.7%", detail: "Test accuracy on Sentiment140 (1.6M tweets)" },
  ],
  stats: {
    projects: 8,
    certifications: 2,
    yearsCoding: 3,
  },
  hiringPitch: [
    "Ships deployed products: Intervo (real-time voice interviews with scored feedback) and Goat Note (PDF study assistant with page-cited answers) are live with authentication and persistence; ResumeFit is a working Chrome extension.",
    "Works across the stack in TypeScript: Next.js App Router frontends, API routes and server actions, Firebase Auth with Admin session cookies, Cloud Firestore and Convex.",
    "Practical LLM engineering: Gemini through the Vercel AI SDK, schema-constrained outputs validated with Zod, retrieval with embeddings and vector search, and citation-grounded answers.",
    "Reports results honestly: the CNN project replaced an overfit notebook model with a cross-validated one (78.8% ± 5.0) and documents its limits.",
    "Strong CS fundamentals (DSA in C++, OOP, DBMS) with an 8.6 CGPA and ML coursework from Stanford/DeepLearning.AI.",
  ],
} as const;

export type Profile = typeof profile;
