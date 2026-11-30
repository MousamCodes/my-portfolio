export type ProjectCategory = "AI/ML" | "Full-Stack" | "Backend" | "Frontend" | "Data" | "Agents";

export interface CaseStudy {
  problem: string;
  solution: string;
  architecture: string[]; // ordered pipeline steps, rendered as a flow
  features: string[];
  challenges: { challenge: string; resolution: string }[];
  results: string[];
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  period: string;
  categories: ProjectCategory[];
  tech: string[];
  featured: boolean;
  status: "live" | "complete" | "in-progress";
  links: { live?: string; github?: string };
  highlights: string[]; // short bullet metrics shown on cards
  caseStudy: CaseStudy;
  /** Role fit hints used by the offline project matcher. */
  roleKeywords: string[];
}

/*
 * Every claim in this file should be checkable against the project's code,
 * README or live site. Do not add metrics, technologies or stories that the
 * repository does not support.
 */
export const projects: Project[] = [
  {
    slug: "intervo",
    title: "Intervo",
    tagline: "Real-time voice AI interview platform",
    description:
      "Mock interviews over live voice. An AI interviewer asks role-specific questions through the Vapi Web SDK, Gemini scores the finished transcript in five categories with schema-validated output, and the feedback is saved to a dashboard.",
    period: "Apr – May 2026",
    categories: ["AI/ML", "Full-Stack"],
    tech: ["Next.js 16", "React", "TypeScript", "Vapi Web SDK", "Vercel AI SDK", "Gemini 2.5 Flash", "Zod", "Firebase Auth", "Cloud Firestore", "Shadcn UI", "Vercel"],
    featured: true,
    status: "live",
    links: {
      live: "https://intervo-interview-ai.vercel.app",
      github: "https://github.com/MousamCodes/Intervo-interview-ai",
    },
    highlights: ["Live voice interviews via Vapi", "Zod-validated scoring in 5 categories", "Firebase session-cookie auth"],
    roleKeywords: ["ai", "ml", "llm", "full-stack", "fullstack", "frontend", "voice", "real-time", "nextjs", "react", "typescript", "firebase", "product", "web"],
    caseStudy: {
      problem:
        "Students preparing for placements rarely get realistic interview practice. Text-based mock interviews miss the pressure of speaking out loud, and human mock interviews are expensive and hard to schedule.",
      solution:
        "Intervo lets a candidate pick a role, level and tech stack, generates a tailored question set, and runs a spoken interview with an AI interviewer in the browser. When the call ends the transcript is scored and the candidate gets a written breakdown.",
      architecture: [
        "Candidate signs in with Firebase Auth; the server exchanges the ID token for an HTTP-only session cookie using the Firebase Admin SDK",
        "An API route asks Gemini 2.5 Flash, through the Vercel AI SDK, for a question set tailored to role, level and tech stack",
        "The route validates the model's JSON output, clamps the question count to 1–15 and saves the interview to Cloud Firestore",
        "In the browser the Vapi Web SDK runs the voice call: the AI interviewer asks the questions and final transcripts are captured from the call event stream",
        "When the call ends the completed transcript is handed to a server action",
        "The server action uses schema-constrained generation (Zod) to score the transcript 0–100 in five categories: communication, technical knowledge, problem solving, cultural fit, and confidence and clarity",
        "Scores, strengths, areas to improve and a final assessment are stored per user in Firestore and shown on the feedback page",
      ],
      features: [
        "Live voice conversation with an AI interviewer",
        "Question sets generated for a specific role, level and tech stack",
        "Structured feedback: five category scores, strengths, improvement areas and a final assessment",
        "Session cookies that are HTTP-only, Secure in production, SameSite=Lax, with a one-week expiry and revocation checks",
        "Dashboard of past interviews with scores and tech-stack icons",
      ],
      challenges: [
        {
          challenge: "Free-form LLM grading is inconsistent and hard to render.",
          resolution: "Feedback is generated against a Zod schema, so every result has the same five scored categories and fields the UI can rely on.",
        },
        {
          challenge: "Keeping sessions out of reach of client-side JavaScript.",
          resolution: "The Firebase ID token is exchanged on the server for an Admin session cookie, which is verified on each request; route-group layouts redirect signed-out users.",
        },
        {
          challenge: "A model can return malformed output or be asked for an unreasonable amount of it.",
          resolution: "The question route validates that the response is a JSON array and clamps request inputs before anything is written to the database.",
        },
      ],
      results: [
        "Deployed on Vercel",
        "Full flow works end to end: sign-in, question generation, voice interview, scoring, feedback page",
      ],
    },
  },
  {
    slug: "goat-note",
    title: "Goat Note",
    tagline: "Chat with your college PDFs, with page citations",
    description:
      "Upload lecture notes, textbooks and past papers, ask questions across any subset of them, and generate exam-style Q&A sets. Every answer cites the page it came from. Deployed with Convex vector search, Clerk auth and Gemini.",
    period: "Oct 2026",
    categories: ["AI/ML", "Full-Stack", "Backend"],
    tech: ["Next.js 16", "Convex", "Vector Search", "Clerk", "Gemini 2.5 Flash", "Gemini Embeddings", "unpdf", "Tailwind CSS 4", "Vercel"],
    featured: true,
    status: "live",
    links: {
      live: "https://goat-note-theta.vercel.app",
      github: "https://github.com/MousamCodes/goat-note",
    },
    highlights: ["Page-cited RAG answers", "Background PDF ingestion", "Flashcard Q&A generator"],
    roleKeywords: ["ai", "ml", "llm", "rag", "backend", "full-stack", "fullstack", "nextjs", "react", "javascript", "vector", "search", "convex", "product", "edtech"],
    caseStudy: {
      problem:
        "Students revise from dozens of PDFs: slides, textbooks, past papers. Finding one fact means scrolling through all of them, and generic chatbots cannot see the files or say which page an answer came from.",
      solution:
        "Goat Note turns a student's PDFs into a private, searchable study assistant. Files are embedded in the background, questions are answered only from retrieved passages with numbered citations and page chips, and the same passages can be turned into practice Q&A sets with progress tracking.",
      architecture: [
        "User signs in with Clerk; every document, passage, message and note is scoped to that account on the server",
        "PDFs (up to 25 MB, multiple at once) are uploaded to Convex file storage",
        "A Convex Node action extracts text per page with unpdf and chunks it (~1000 chars, 150 overlap, page-aware)",
        "Chunks are embedded in batches with Gemini (768 dims) and written to a table with a vector index; the document card updates live",
        "A question is embedded, Convex vectorSearch returns the top 8 passages filtered to the selected documents",
        "Gemini 2.5 Flash answers only from those passages, citing [1], [2]; messages appear in the UI from the database",
        "Q&A mode samples passages evenly and asks Gemini for JSON question/answer pairs stored as a set",
      ],
      features: [
        "Multi-PDF drag-and-drop upload with live processing status",
        "Ask across any subset of documents with conversation history",
        "Numbered citations with page chips under every answer",
        "Practice Q&A: 5 to 20 generated questions, reveal one by one, mark known, track progress",
        "Autosaving quick notes with pinning, colours and search",
        "Light and dark mode, responsive layout",
      ],
      challenges: [
        {
          challenge: "Embedding a large textbook inside a web request is not practical, and the free embedding tier is rate limited.",
          resolution: "Extraction and chunking run in a Convex background action, and embedding is a paced background job that works in batches and retries when rate limited, while the document card updates reactively.",
        },
        {
          challenge: "Keeping answers honest and traceable.",
          resolution: "The model receives only the retrieved passages, must cite them by number, and the UI maps citations back to page numbers so students can verify.",
        },
        {
          challenge: "A citation has to point at a real page.",
          resolution: "Page-aware chunking with overlap keeps each passage tied to one page while preserving context.",
        },
      ],
      results: [
        "Deployed on Vercel with Convex; no separate vector database or job queue to run",
        "End-to-end: auth, upload, ingestion, retrieval, cited answers, Q&A generation and notes",
      ],
    },
  },
  {
    slug: "resumefit",
    title: "ResumeFit",
    tagline: "Chrome extension that tailors your resume to any job page",
    description:
      "Open a job posting, click once, and get a fit score, matched and missing keywords, a tailored one-page resume, a cover letter and likely interview questions. Runs entirely in the browser on the user's own Gemini key, with zero servers.",
    period: "Oct 2026",
    categories: ["AI/ML", "Agents", "Full-Stack"],
    tech: ["JavaScript", "Chrome Extension (MV3)", "Side Panel API", "Gemini API", "JSON Schema", "chrome.storage", "Markdown"],
    featured: true,
    status: "complete",
    links: { github: "https://github.com/MousamCodes/my-portfolio/tree/main/extension" },
    highlights: ["Fit score 0-100 per listing", "Bring-your-own-key, zero infra", "Score works offline, no key needed"],
    roleKeywords: ["ai", "llm", "frontend", "javascript", "chrome", "extension", "automation", "product", "full-stack", "fullstack", "agent", "agents"],
    caseStudy: {
      problem:
        "Tailoring a resume for every application is slow and repetitive, so it is tempting to send the same one everywhere. Many existing tools need an account, a subscription and uploading your resume to someone else's server.",
      solution:
        "A Manifest V3 Chrome extension with a side panel. It reads the job text from the active tab, scores fit locally, and, if the user has pasted a Gemini key, returns a structured JSON result: tailored resume, cover letter, tips and interview questions. Nothing leaves the browser except the call to Google's API.",
      architecture: [
        "Icon click opens the side panel (background service worker)",
        "activeTab + scripting run an extractor inside the job page: JSON-LD structured data first, then common title, company and description selectors, then the largest text block as a fallback",
        "Offline matcher computes a keyword fit score from the listing's own vocabulary; no key needed",
        "With a key, a Gemini REST call with a JSON response schema returns resume, cover letter, keywords, tips and questions",
        "A small safe Markdown renderer shows the editable result; chrome.storage keeps the resume, key and recent results locally",
        "Export page uses the browser's print-to-PDF; copy and .md download are also supported",
      ],
      features: [
        "One-click tailoring from a job page",
        "Fit score and verdict even without an API key",
        "Grounding rule: the model may only use facts present in the user's resume",
        "Editable Markdown output, copy, download or save as PDF",
        "Minimal permissions: activeTab, scripting, storage, sidePanel and one host permission for the Gemini endpoint",
      ],
      challenges: [
        {
          challenge: "Job sites render listings very differently.",
          resolution: "The in-page extractor tries structured data, then a list of common selectors, then the largest text block; a paste box covers pages that still cannot be read.",
        },
        {
          challenge: "Getting reliable structured output from the model.",
          resolution: "Used Gemini's JSON schema response mode so the result always parses into the same fields.",
        },
        {
          challenge: "Running with no backend.",
          resolution: "Bring-your-own-key design: the extension calls Gemini directly with the user's own key, so there is nothing to host.",
        },
      ],
      results: [
        "Installable from the repo in Chrome developer mode",
        "No server to host and no user data collected",
      ],
    },
  },
  {
    slug: "job-apply-ai",
    title: "Job-Apply AI Agent",
    tagline: "Internship application pipeline with a browser agent",
    description:
      "A command-line pipeline, still in progress, that collects internship listings into a tracker and is designed to score each one against a candidate profile, draft a tailored resume and cover letter, and fill in applications in a real browser with a human confirming before submit.",
    period: "2026",
    categories: ["Agents", "AI/ML", "Backend"],
    tech: ["Python", "Playwright", "Claude API", "openpyxl", "YAML"],
    featured: false,
    status: "in-progress",
    links: {},
    highlights: ["Collects listings into a ranked tracker", "Human-confirmed submit by default", "Reuses logged-in browser sessions"],
    roleKeywords: ["ai", "agent", "agents", "automation", "python", "llm", "backend", "scraping", "playwright"],
    caseStudy: {
      problem:
        "Applying to dozens of internships means re-reading every listing, rewriting the resume for each one and filling the same forms again and again, while keeping a spreadsheet up to date by hand.",
      solution:
        "A pipeline of commands (collect → match → tailor → apply → status). Collection from Internshala and LinkedIn and the spreadsheet tracker work today. The LLM matching, tailoring and browser-apply steps are implemented and still being tested end to end.",
      architecture: [
        "collect: read public listing pages (Internshala, LinkedIn guest endpoints) into an Excel tracker",
        "match: fetch each job description and ask the LLM for a fit score, verdict, missing skills and expected questions",
        "tailor: generate a role-specific resume PDF, cover letter and prepared answers from profile.yaml",
        "apply: Playwright drives Chrome with saved login sessions, fills forms and waits for confirmation",
        "status: write application status and dates back into the tracker spreadsheet",
      ],
      features: [
        "Grounded generation: prompts restrict the model to facts present in profile.yaml",
        "Human-in-the-loop submit by default, with an opt-in auto-submit flag",
        "Reuses logged-in browser sessions so the agent never handles passwords",
        "Ranked tracker with verdicts and notes per listing",
      ],
      challenges: [
        {
          challenge: "LinkedIn cookie-walls guest searches after a few views, and Internshala pads city results with other cities.",
          resolution: "Fell back to LinkedIn's guest job-postings endpoint, cleared only that site's cookies, and filtered Internshala results by city afterwards.",
        },
        {
          challenge: "The spreadsheet is locked while it is open in Excel.",
          resolution: "The tracker module detects the lock and reports it clearly instead of silently losing status updates.",
        },
      ],
      results: [
        "173 listings collected from Internshala and LinkedIn into a ranked tracker",
        "Matching, tailoring and apply steps are not yet verified against live runs",
      ],
    },
  },
  {
    slug: "cnn-emotion-classifier",
    title: "Happy or Sad? CNN Image Classifier",
    tagline: "A small CNN trained from scratch, with cross-validated results and an in-browser demo",
    description:
      "A compact convolutional network in TensorFlow/Keras that classifies a photo as happy or sad. Rebuilt from an overfit notebook model, measured with stratified 5-fold cross-validation (78.8% ± 5.0 on 160 images), and shipped as a demo that runs in the browser with no server.",
    period: "2025 · rebuilt Nov 2026",
    categories: ["AI/ML"],
    tech: ["Python", "TensorFlow", "Keras", "CNN", "Cross-validation", "JavaScript", "Vercel"],
    featured: false,
    status: "live",
    links: {
      live: "https://image-classifier-cnn-gamma.vercel.app",
      github: "https://github.com/MousamCodes/image-classifier-cnn",
    },
    highlights: ["78.8% ± 5.0 accuracy, 5-fold CV", "Train/test gap cut from 29.9 to 12.4 points", "Runs in the browser, no server"],
    roleKeywords: ["ml", "ai", "deep learning", "computer vision", "cnn", "tensorflow", "data", "research", "python"],
    caseStudy: {
      problem:
        "The original notebook model (3 conv layers, Flatten, no regularisation) memorised its 160 training images: 99.3% train accuracy against 69.4% on unseen images. Its validation set was a single batch of 32 images, too small to trust, and its prediction cells had a bug that always returned class 0.",
      solution:
        "Rebuilt the model as a smaller, regularised network and replaced the single split with stratified 5-fold cross-validation, so every image is tested once by a model that never saw it. The trained model is exported and runs in the browser.",
      architecture: [
        "96×96 RGB input scaled to 0..1",
        "4 × [Conv 3×3 → BatchNorm → ReLU → MaxPool] with 16, 32, 64 and 128 filters",
        "Global average pooling in place of Flatten (106,546 weights against 420,082 before)",
        "Dropout 0.3 → Dense 64 → Dropout 0.15 → Dense 2 (softmax)",
        "Training with augmentation (flip, rotation, zoom, shift, contrast), L2 weight decay, class weights, early stopping and learning-rate reduction",
        "Stratified 5-fold cross-validation of both the original and the new model",
        "Export to a dependency-free JavaScript forward pass, checked against Keras outputs",
      ],
      features: [
        "Side-by-side comparison of the original and improved models under the same folds",
        "Confusion matrix, per-class precision and recall, and training curves",
        "Command-line prediction for your own images",
        "Browser demo that runs the model locally",
      ],
      challenges: [
        {
          challenge: "Only 160 images, with unbalanced classes (91 happy, 69 sad).",
          resolution: "Augmentation applied to training batches only, class weights, and cross-validation so the estimate does not depend on one lucky split.",
        },
        {
          challenge: "The Flatten layer gave the model room to memorise.",
          resolution: "Global average pooling cut the weights to about a quarter, and batch normalisation, dropout and L2 added regularisation.",
        },
        {
          challenge: "The model is still weak on sad images.",
          resolution: "Reported rather than hidden: sad recall is 0.65, and the README lists the limits of a dataset this small.",
        },
      ],
      results: [
        "78.8% ± 5.0 test accuracy, up from 69.4% ± 7.2 for the original notebook model",
        "Train/test gap reduced from 29.9 to 12.4 points",
        "Happy: precision 0.77, recall 0.89. Sad: precision 0.82, recall 0.65",
        "Treat the accuracy as an estimate: 160 images is a very small dataset and it only knows two moods",
      ],
    },
  },
  {
    slug: "twitter-sentiment-analysis",
    title: "Twitter Sentiment Analysis",
    tagline: "TF-IDF and Logistic Regression on 1.6 million tweets",
    description:
      "A baseline sentiment classifier trained on the Sentiment140 dataset. Tweets are cleaned and stemmed, vectorised with TF-IDF and classified as positive or negative with Logistic Regression, reaching 77.7% test accuracy.",
    period: "Jul 2025",
    categories: ["AI/ML", "Data"],
    tech: ["Python", "pandas", "NumPy", "NLTK", "scikit-learn", "TF-IDF", "Logistic Regression", "Google Colab"],
    featured: false,
    status: "complete",
    links: { github: "https://github.com/MousamCodes/twitter-sentiment-analysis" },
    highlights: ["77.7% test accuracy", "1.6M-tweet Sentiment140 dataset", "Saved model for reuse"],
    roleKeywords: ["data", "analytics", "nlp", "ml", "ai", "python", "analyst", "scikit-learn"],
    caseStudy: {
      problem:
        "Sentiment classification on short, noisy social-media text is a standard first NLP problem: mentions, URLs, slang and inconsistent spelling all get in the way of a simple model.",
      solution:
        "A classical pipeline in a Colab notebook: clean and stem the text, turn it into TF-IDF vectors, train a Logistic Regression classifier and evaluate it on a held-out split.",
      architecture: [
        "Load the 1.6M-tweet Sentiment140 dataset (latin-1 encoding); map the positive label 4 to 1",
        "Clean text: remove mentions, URLs and punctuation; remove stop-words; apply Porter stemming with NLTK",
        "Convert text to TF-IDF vectors",
        "Stratified 80/20 train-test split",
        "Train Logistic Regression (max_iter=1000)",
        "Evaluate on the test set and save the trained model with pickle",
      ],
      features: [
        "End-to-end notebook from raw CSV to saved model",
        "Binary positive/negative prediction for new text",
        "Train and test accuracy reported side by side",
      ],
      challenges: [
        {
          challenge: "A bag-of-words model has a ceiling on this kind of text.",
          resolution: "Kept as a baseline: train accuracy is 80.4% and test accuracy 77.7%, a small gap that shows little overfitting.",
        },
      ],
      results: ["77.7% test accuracy (80.4% on training data)", "Trained model saved for reuse"],
    },
  },
  {
    slug: "edgerunners",
    title: "Edgerunners · David & Lucy",
    tagline: "A cinematic, scroll-driven fan page in pure HTML, CSS and JS",
    description:
      "A single-file cyberpunk tribute page: nine scroll chapters with parallax imagery, glitch typography, scanline and film-grain overlays, and the song played through the YouTube IFrame API behind a sound-on gate. No framework, no build step.",
    period: "Oct 2026",
    categories: ["Frontend"],
    tech: ["HTML", "CSS", "Vanilla JavaScript", "IntersectionObserver", "YouTube IFrame API", "CSS Animations", "Vercel"],
    featured: false,
    status: "live",
    links: { live: "https://edgerunners-david-lucy.vercel.app" },
    highlights: ["No framework, ~50 KB page", "Chapter-based parallax storytelling", "Reduced-motion aware"],
    roleKeywords: ["frontend", "web", "design", "css", "javascript", "ui", "creative", "animation", "html"],
    caseStudy: {
      problem:
        "Most fan pages are a wall of images. The goal was a page that feels like the show: neon, noisy, emotional, with the music playing, in a single file that works on a phone.",
      solution:
        "A hand-written single HTML file. The story is split into chapters that reveal on scroll, each with its own full-bleed artwork, parallax depth and glitching title. Global overlays (scanlines, animated grain, vignette) give the CRT look. A sound-on gate starts the track through the YouTube IFrame API, since browsers block autoplay with audio.",
      architecture: [
        "Chapters are sections with data attributes for the chapter number and name",
        "IntersectionObserver toggles the visible state per chapter, driving CSS transitions",
        "A requestAnimationFrame loop moves parallax layers based on scroll position",
        "Scanlines, film grain (SVG turbulence filter) and vignette are fixed overlays",
        "Glitch titles are built with clip-path keyframe animations",
        "The YouTube IFrame API plays the song after the user clicks the gate; an equaliser animates while it plays",
        "A CREATOR config object renders social and support buttons only for links that are filled in",
      ],
      features: [
        "Nine scroll chapters with full-bleed imagery and parallax",
        "Glitch, drift and pulse animations built in CSS",
        "Sound-on gate with music and an equaliser animation",
        "Open Graph tags for a rich share preview",
        "Respects prefers-reduced-motion",
        "Config-driven creator section with social links",
      ],
      challenges: [
        {
          challenge: "Autoplaying audio is blocked by browsers.",
          resolution: "A deliberate click-to-enter gate that doubles as the title card; playback starts from that user gesture via the IFrame API.",
        },
        {
          challenge: "Layered overlays and parallax can make scrolling heavy on phones.",
          resolution: "One animated grain layer, parallax driven by a single requestAnimationFrame loop, and reduced effects under prefers-reduced-motion.",
        },
        {
          challenge: "The song will not play when the file is opened from disk.",
          resolution: "A one-click local server script and a note in the README so the page always runs over HTTP.",
        },
      ],
      results: [
        "Live on Vercel: about 50 KB of HTML, CSS and JavaScript plus images, with no libraries",
        "Front-end work outside of frameworks: layout, motion design and media APIs",
      ],
    },
  },
  {
    slug: "ai-developer-hq",
    title: "AI Developer HQ (this site)",
    tagline: "A portfolio that is itself an AI product",
    description:
      "This portfolio: a SaaS-style dashboard with product case studies and two AI features (Ask My Portfolio and a role-based project matcher) powered by retrieval over the site's own content.",
    period: "Oct 2026",
    categories: ["Full-Stack", "AI/ML"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Gemini API", "Embeddings", "RAG", "Vercel"],
    featured: false,
    status: "live",
    links: { live: "https://my-portfolio-ten-mu-77.vercel.app", github: "https://github.com/MousamCodes/my-portfolio" },
    highlights: ["Streaming RAG chat", "Role → project matcher", "Zero-infra, free tier"],
    roleKeywords: ["frontend", "full-stack", "fullstack", "ai", "react", "nextjs", "typescript", "design", "web"],
    caseStudy: {
      problem: "Recruiters skim portfolios in seconds. A static list of projects does not show how someone thinks or what they can build with AI tooling.",
      solution: "Make the portfolio an AI application: visitors ask questions in natural language and get grounded answers, or pick a role and get ranked, explained project recommendations.",
      architecture: [
        "Profile and project case studies live as typed data modules",
        "A build script chunks that data and stores Gemini embeddings in a JSON index",
        "The chat API embeds the question, ranks chunks by cosine similarity and streams a grounded Gemini answer",
        "The matcher API asks Gemini for structured JSON scores per project, with an offline keyword fallback",
      ],
      features: ["Streaming chat with source chips", "Structured JSON project matching", "Static case-study pages with SEO metadata"],
      challenges: [
        { challenge: "Keeping AI answers honest.", resolution: "The model only sees retrieved chunks and is instructed to say when something is not in the portfolio." },
        { challenge: "Streaming without a heavy client library.", resolution: "The API returns a plain text stream and the widget reads it with the Fetch reader API; sources travel in a response header." },
      ],
      results: ["Zero-infrastructure RAG: no vector database, runs on Vercel free tier"],
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const allCategories: ProjectCategory[] = ["AI/ML", "Full-Stack", "Backend", "Frontend", "Agents", "Data"];
