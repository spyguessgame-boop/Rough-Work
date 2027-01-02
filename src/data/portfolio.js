/* =====================================================================
   PORTFOLIO DATA — single source of truth for the ENTIRE website.
   ---------------------------------------------------------------------
   HOW THIS WORKS
   • Change any value below, save, and the whole site updates.
     You never need to touch a component again.
   • Icons: every `icon: "name"` refers to a hand-drawn SVG icon in
     src/components/icons/Icon.jsx. Open that file to see all names,
     or add your own there and reference it here.
   • Images: any remote URL works. If a URL is broken or missing, the
     site automatically falls back to a generated cover — nothing
     breaks visually.
   • There are NO emojis anywhere. All marks are custom SVG icons.

   SECTIONS IN THIS FILE
     1. site           — page title, description, resume link
     2. hero           — above-the-fold intro (name, roles, photo)
     3. about          — bio, location, animated stats
     4. sections       — the eyebrow/title of every section
     5. skillGroups    — grouped skills chips
     6. projects       — featured flag picks the dark hero tile
     7. experience     — roles, including multi-role progressions
     8. education      — degrees
     9. blogs          — Medium articles (Writing section)
    10. social         — social links (array, easy to reorder/add)
    11. contact        — email, phone, location
    12. navItems       — navigation order and labels
   ===================================================================== */

/* ---------------------------------------------------------------- 1. site */
export const site = {
  title: "Tirth Patel — AI/ML Developer",
  description:
    "Portfolio of Tirth Patel — AI/ML Developer and Software Engineer building real-world intelligent systems.",
  resumeUrl: "#", // replace "#" with your resume PDF link when ready
  resumeLabel: "Resume"
};

/* ---------------------------------------------------------------- 2. hero */
export const hero = {
  name: "Tirth Patel",
  title: "AI/ML Developer · Software Engineer",
  tagline:
    "AI / ML Enthusiast | Building Real-World Applications | Passionate About Innovation & Growth",
  photo:
    "https://res.cloudinary.com/dxizenw72/image/upload/v1786466656/Best_1_copy_tkycr1.jpg",
  roles: [
    "AI/ML Developer",
    "Software Engineer",
    "Deep Learning Enthusiast",
    "Problem Solver"
  ]
};

/* ---------------------------------------------------------------- 3. about */
export const about = {
  description:
    "I am passionate about Artificial Intelligence, Machine Learning, and Deep Learning. I enjoy building intelligent systems that solve real-world problems and continuously explore modern AI technologies. My goal is to contribute to cutting-edge AI research while engineering scalable software that creates real impact.",
  location: "Gandhinagar, Gujarat, India",
  timezone: "Indian Standard Time (IST)",
  stats: [
    { id: "years", label: "Years Learning", value: "2+", icon: "book" },
    { id: "built", label: "Projects Built", value: "10+", icon: "rocket" },
    { id: "tech", label: "Technologies", value: "15+", icon: "bolt" }
  ]
};

/* ---------------------------------------------------------------- 4. sections */
/* The eyebrow (small label) and title shown at the top of each section. */
export const sections = {
  about: { eyebrow: "About", title: "Building intelligent systems that ship." },
  skills: { eyebrow: "Skills", title: "The toolkit." },
  projects: { eyebrow: "Projects", title: "Selected work." },
  experience: { eyebrow: "Experience", title: "Where I've been." },
  education: { eyebrow: "Education", title: "Foundation." },
  blogs: { eyebrow: "Writing", title: "Notes on AI, explained simply." },
  contact: { eyebrow: "Contact", title: "Let's build something intelligent." }
};

/* ---------------------------------------------------------------- 5. skills */
export const skillGroups = [
  {
    id: "languages",
    title: "Programming Languages",
    skills: [
      { name: "C", icon: "c" },
      { name: "C++", icon: "cpp" },
      { name: "Python", icon: "python" },
      { name: "JavaScript", icon: "js" },
      { name: "NodeJS", icon: "hexagon" }
    ]
  },
  {
    id: "aiml",
    title: "AI & Machine Learning",
    skills: [
      { name: "Deep Learning", icon: "network" },
      { name: "Machine Learning", icon: "trending" },
      { name: "PyTorch", icon: "flame" },
      { name: "OpenCV", icon: "eye" },
      { name: "NumPy", icon: "cube" },
      { name: "Pandas", icon: "chart" }
    ]
  },
  {
    id: "web",
    title: "Web Development",
    skills: [
      { name: "HTML5", icon: "shield5" },
      { name: "CSS3", icon: "shield3" },
      { name: "JavaScript", icon: "js" },
      { name: "NodeJS", icon: "hexagon" },
      { name: "ExpressJS", icon: "ex" },
      { name: "MongoDB", icon: "leaf" },
      { name: "Mongoose", icon: "database" }
    ]
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    skills: [
      { name: "Git", icon: "git" },
      { name: "Linux", icon: "linux" },
      { name: "GitHub", icon: "github" },
      { name: "MySQL", icon: "database" },
      { name: "PostgreSQL", icon: "database" }
    ]
  },
  {
    id: "soft",
    title: "Human Skills",
    skills: [
      { name: "Leadership", icon: "users" },
      { name: "Communication", icon: "chat" },
      { name: "Problem Solving", icon: "bulb" }
    ]
  }
];

/* ---------------------------------------------------------------- 6. projects */
/* `featured: true` renders that project as the large dark scroll tile. */
export const projects = [
  {
    id: "tirz-m1",
    title: "TirZ — M1 (460M)",
    featured: true,
    highlight:
      "417,887,232 trainable parameters. A GPT-style decoder-only transformer, designed and trained from scratch.",
    description:
      "TirZ M1 is a GPT-style decoder-only transformer language model comprising 417,887,232 trainable parameters, designed and trained from scratch by Tirth Patel (@Tirth9978) under the OpenTirZ organization. Built upon the foundational principles established in the landmark Attention Is All You Need paper.",
    technologies: ["Large Language Model", "Python", "PyTorch", "Transformer", "LLM"],
    github: "https://github.com/OpenTirZ/TirZ-M1",
    liveDemo: "#",
    image: "https://raw.githubusercontent.com/OpenTirZ/TirZ-M1/main/Logo.png"
  },
  {
    id: "emotion-dnn",
    title: "Emotion Detection DNN V1",
    featured: false,
    description:
      "Deep Neural Network-based emotion detection system built using PyTorch. The project implements an end-to-end NLP pipeline including custom tokenization, vocabulary construction, sequence padding, and an LSTM-based neural network to classify emotions from real-world text.",
    technologies: ["Python", "PyTorch", "Pandas", "NumPy"],
    github: "https://github.com/Tirth9978/emotion-detection-dnn-v1",
    liveDemo: "#",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop"
  },
  {
    id: "isac-6g",
    title: "Physical Validation of 6G ISAC Limits",
    featured: false,
    description:
      "Validated the theoretical limits of Integrated Sensing and Communication (ISAC) using commercial off-the-shelf acoustic hardware, demonstrating how real-world physics impacts EFIM-based designs.",
    technologies: ["Python", "Communication Systems"],
    github: "https://github.com/Tirth9978/6G-ISAC-Physical-Validation",
    liveDemo: "#",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBBezMdGdNvwHWumT_RaL5zkDUdghl02l6TQ&s"
  },
  {
    id: "newgit",
    title: "NewGit2.0",
    featured: false,
    description:
      "A Git-like version control system written in C for Linux implementing commands such as config, init, add, commit, and revert. Internally uses fork(), pipes, POSIX threads, and efficient buffered I/O.",
    technologies: ["System Design", "Linux", "C", "System Programming"],
    github: "https://github.com/Tirth9978/NewGit2.0",
    liveDemo: "#",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop"
  },
  {
    id: "ai-assistant",
    title: "Practical AI Assistant",
    featured: false,
    description:
      "A Python-based voice assistant capable of understanding spoken commands, opening websites, providing weather updates, telling the current time, and automating everyday tasks through speech recognition.",
    technologies: ["Python", "Speech Recognition", "API Integration"],
    github: "https://github.com/Tirth9978/Practical-AI-Assistant",
    liveDemo: "#",
    image:
      "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=600&h=400&fit=crop"
  }
];

/* ---------------------------------------------------------------- 7. experience */
/* type: "progression" = multiple roles at one org · "single" = one role   */
export const experience = [
  {
    id: "mstc-dau",
    org: "Microsoft Student Technical Club — DAU",
    icon: "terminal",
    type: "progression",
    totalDuration: "Sept 2025 — Present",
    roles: [
      {
        role: "Member",
        duration: "Sept 2025 — April 2026",
        description:
          "Actively participated in technical workshops, hackathons, AI/ML learning sessions, and community initiatives while collaborating with fellow students."
      },
      {
        role: "Deputy Convener",
        duration: "April 2026 — Present",
        description:
          "Leading club operations, organizing technical events, coordinating teams, mentoring members, and promoting AI/ML innovation within the university community.",
        current: true
      }
    ]
  },
  {
    id: "alumni-cell",
    org: "Student Alumni Cell",
    icon: "users",
    type: "single",
    totalDuration: "Sept 2025 — Feb 2026",
    roles: [
      {
        role: "Member",
        duration: "Sept 2025 — Feb 2026",
        description:
          "Managed alumni engagement programs, coordinated networking events, and assisted in organizing seminars and mentorship sessions."
      }
    ]
  },
  {
    id: "btech-project",
    org: "BTech Exploration Project",
    icon: "flask",
    type: "single",
    totalDuration: "Jan 2025 — Dec 2025",
    roles: [
      {
        role: "Exploration Project Lead",
        duration: "Jan 2025 — Dec 2025",
        description:
          "Led a multidisciplinary project focused on designing an accident prevention mechanism for railway systems using IoT sensors and real-time monitoring."
      }
    ]
  }
];

/* ---------------------------------------------------------------- 8. education */
export const education = [
  {
    id: "dau",
    college: "Dhirubhai Ambani University",
    degree: "Bachelor of Technology",
    branch: "Information and Communication Technology (ICT)",
    duration: "2024 — 2028",
    gpa: "7.5 CGPA",
    icon: "cap"
  }
];

/* ---------------------------------------------------------------- 9. blogs */
/* Medium articles — the Writing section renders these automatically.
   Empty `image` strings are fine; a generated cover is used instead.   */
export const blogs = [
  {
    id: "text-clustering",
    title: "Text Clustering: Finding Hidden Structure in Unstructured Text",
    excerpt:
      "Text clustering is the process of organizing text documents into groups based on their semantic similarity.",
    category: "NLP",
    date: "Sep 7, 2026",
    readTime: "12 min read",
    image: "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*8ap78VTKeF4ddP5Sfl_MBA.png",
    link: "https://medium.com/@tirthppatel9999/text-clustering-finding-hidden-structure-in-unstructured-text-1405b7a3f845"
  },
  {
    id: "accuracy-precision-recall",
    title: "Understanding Accuracy, Precision, Recall, and F1-Score with Real-Life Examples",
    excerpt:
      "A simple explanation of Accuracy, Precision, Recall, and F1-Score using a real-life AI cancer detection example and confusion matrix.",
    category: "Machine Learning",
    date: "Jun 14, 2026",
    readTime: "2 min read",
    image: "",
    link: "https://medium.com/@tirthppatel9999/understanding-accuracy-precision-recall-and-f1-score-with-real-life-examples-56c7c7349655"
  },
  {
    id: "encoder-vs-decoder",
    title: "Encoder vs Decoder in LLMs: A Beginner's Guide to Understanding Transformer Models",
    excerpt:
      "A beginner-friendly explanation of encoder-only, decoder-only, and encoder-decoder Transformer architectures and their real-world applications.",
    category: "LLM",
    date: "Jun 13, 2026",
    readTime: "2 min read",
    image: "https://miro.medium.com/v2/resize:fit:1400/format:webp/0*Hc0KV5L7Yoq37LIV",
    link: "https://medium.com/@tirthppatel9999/encoder-vs-decoder-in-llms-a-beginners-guide-to-understanding-transformer-models-e913a3c00962"
  },
  {
    id: "softmax",
    title: "What is the Softmax Function?",
    excerpt:
      "Understand how Softmax converts logits into probabilities and why it is widely used in classification, sentiment analysis, and Large Language Models.",
    category: "Deep Learning",
    date: "Jun 10, 2026",
    readTime: "2 min read",
    image: "",
    link: "https://medium.com/@tirthppatel9999/what-is-the-softmax-function-3a3bc6957b8e"
  },
  {
    id: "mla",
    title: "What is Multi Head Latent Attention (MLA)",
    excerpt:
      "An introduction to Multi-Head Latent Attention, an advanced attention mechanism designed to make LLM inference more memory efficient.",
    category: "LLM",
    date: "May 27, 2026",
    readTime: "4 min read",
    image: "https://miro.medium.com/v2/resize:fit:1400/format:webp/0*WQfOdlMWpf3E_kOr",
    link: "https://medium.com/@tirthppatel9999/what-is-multi-head-latent-attention-mla-7365d1e5c00e"
  },
  {
    id: "layer-norm",
    title: "Understanding Layer Normalization in LLMs — Why Do We Need It?",
    excerpt:
      "A beginner-friendly explanation of Layer Normalization and why normalization is an important component of modern Large Language Models.",
    category: "LLM",
    date: "May 21, 2026",
    readTime: "4 min read",
    image: "https://miro.medium.com/v2/resize:fit:1400/format:webp/0*gRv8zrBQ5qyiykOZ",
    link: "https://medium.com/@tirthppatel9999/understanding-layer-normalization-in-llms-why-do-we-need-it-4cf880cc88b9"
  },
  {
    id: "attention-scores-weights",
    title: "Attention Scores vs Attention Weights in Self-Attention — The Difference Nobody Explains Clearly",
    excerpt:
      "A clear explanation of the difference between attention scores and attention weights in the self-attention mechanism used by Transformers.",
    category: "Transformers",
    date: "May 14, 2026",
    readTime: "3 min read",
    image: "https://miro.medium.com/v2/resize:fit:1400/format:webp/0*0q1eqHhCecwf0xMr",
    link: "https://medium.com/@tirthppatel9999/attention-scores-vs-attention-weights-in-self-attention-the-difference-nobody-explains-clearly-ce7699e6f385"
  },
  {
    id: "dot-product",
    title: "Understanding Dot Product in Self-Attention",
    excerpt:
      "Learn how the dot product is used in Self-Attention to measure relationships between queries and keys.",
    category: "Transformers",
    date: "May 13, 2026",
    readTime: "3 min read",
    image: "https://miro.medium.com/v2/resize:fit:1400/format:webp/0*0JndI20leOcbieWG",
    link: "https://medium.com/@tirthppatel9999/understanding-dot-product-in-self-attention-420c2ed3c0d7"
  },
  {
    id: "voice-assistant",
    title: "Practical AI Voice Assistant",
    excerpt:
      "A practical Python-based AI Voice Assistant capable of interacting naturally, opening websites, telling the time, fetching weather information, and more.",
    category: "Artificial Intelligence",
    date: "Jan 14, 2026",
    readTime: "4 min read",
    image: "",
    link: "https://medium.com/@tirthppatel9999/practical-ai-voice-assistant-4c00590a49f2"
  },
  {
    id: "emotion-dnn-blog",
    title: "Emotion Detection using Deep Neural Networks",
    excerpt:
      "An end-to-end Emotion Detection project using Deep Neural Networks and PyTorch to classify human emotions.",
    category: "Deep Learning",
    date: "Jan 9, 2026",
    readTime: "5 min read",
    image: "https://miro.medium.com/v2/resize:fit:1400/format:webp/0*YkGNaEYnqZfmZzyk",
    link: "https://medium.com/@tirthppatel9999/emotion-detection-using-deep-neural-networks-0f1096501ded"
  },
  {
    id: "what-is-ml",
    title: "What is Machine Learning? A Beginner's Guide with Simple Examples",
    excerpt:
      "A beginner-friendly introduction to Machine Learning, explaining the core idea of how machines learn from data with simple examples.",
    category: "Machine Learning",
    date: "Sep 21, 2025",
    readTime: "3 min read",
    image: "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*eFL4VIs8YTJucAnrTj7iAA.png",
    link: "https://medium.com/@tirthppatel9999/what-is-machine-learning-a-beginners-guide-with-simple-examples-2ea0674b37ac"
  }
];

/* ---------------------------------------------------------------- 10. social */
export const social = [
  { id: "github", label: "GitHub", icon: "github", url: "https://github.com/Tirth9978" },
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/tirth-patel-34635832a"
  },
  {
    id: "instagram",
    label: "Instagram",
    icon: "instagram",
    url: "https://www.instagram.com/tirth_patel_9978/"
  },
  {
    id: "huggingface",
    label: "Hugging Face",
    icon: "huggingface",
    url: "https://huggingface.co/Tirth9978"
  },
  {
    id: "medium",
    label: "Medium",
    icon: "medium",
    url: "https://medium.com/@tirthppatel9999"
  }
];

/* ---------------------------------------------------------------- 11. contact */
export const contact = {
  email: "tirthppatel9978@gmail.com",
  phone: "+91 7984574445",
  location: "Gandhinagar, Gujarat, India"
};

/* ---------------------------------------------------------------- 12. navItems */
export const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" }
];
