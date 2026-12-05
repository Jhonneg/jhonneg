import type { FeaturedProjectName } from "@/lib/i18n/dictionaries";

export type ProjectCardProps = {
  name: FeaturedProjectName;
  description: string;
  anchorLink: string;
  mediaUrl: string;
  techStack: string[];
  sourceLink: string;
  linkKind?: "demo" | "source";
};

export type ProjectCardPythonProps = ProjectCardProps;

export const projectsData: ProjectCardProps[] = [
  {
    name: "ECHO",
    sourceLink: "https://github.com/Jhonneg/echoJs",
    techStack: ["TypeScript", "React", "Three.js", "GLSL", "Web Audio API"],
    description:
      "In-browser music visualizer that turns songs into audio-reactive 3D landscapes",
    anchorLink: "https://echoespart3.netlify.app/",
    mediaUrl:
      "https://github.com/user-attachments/assets/03625f8e-48e8-4406-8363-0666c1adacd8",
  },
  {
    name: "Multiplayer Pong",
    sourceLink: "https://github.com/Jhonneg/PongJS",
    linkKind: "source",
    techStack: ["Node", "Socket.io"],
    description: "Multiplayer Pong game build with Node/Express and Socket.io",
    anchorLink: "https://github.com/Jhonneg/PongJS",
    mediaUrl:
      "https://github.com/Jhonneg/PongJS/assets/94491571/733b62cc-e616-4380-9c98-c13c5e75b717",
  },
  {
    name: "Lina",
    sourceLink: "https://github.com/Jhonneg/Lina",
    techStack: ["Next.js", "React", "Three.js", "PostgreSQL", "OpenAI"],
    description: "A 3D conversational orb made in React and ThreeJs",
    anchorLink: "https://ai-lina.netlify.app/",
    mediaUrl:
      "https://github.com/user-attachments/assets/681f6b66-fa26-48c7-9698-8d23b3831821",
  },
  {
    name: "Discord weather bot",
    sourceLink: "https://github.com/Jhonneg/DiscordJS",
    linkKind: "source",
    techStack: ["Node", "Express"],
    description: "Discord weather bot built with DiscordJS",
    anchorLink: "https://github.com/Jhonneg/DiscordJS",
    mediaUrl:
      "https://github.com/user-attachments/assets/4fc96fe3-5d4d-442c-b7ce-042656e1dec3",
  },
  {
    name: "Face Recognition App",
    sourceLink: "https://github.com/Jhonneg/smartbrainJSX",
    techStack: ["Next.js", "React", "Tailwind CSS", "Clarifai API"],
    description: "Face recognition app built with Next.js and the Clarifai API",
    anchorLink: "https://smartbrian.netlify.app/",
    mediaUrl:
      "https://github.com/user-attachments/assets/7bd3b2f7-c801-4c24-9d36-a0fc6e290271",
  },
  {
    name: "Planets Express",
    sourceLink: "https://github.com/Jhonneg/planetsExpress",
    linkKind: "source",
    techStack: ["React", "Node/Express", "Docker", "Jest", "MongoDB"],
    description: "Space flight Database",
    anchorLink: "https://github.com/Jhonneg/planetsExpress",
    mediaUrl:
      "https://github.com/user-attachments/assets/d2e253d2-c71a-45a5-ae65-424a65c9d794",
  },
];

export const projectsDataPython: ProjectCardPythonProps[] = [
  {
    name: "Job Agent",
    sourceLink: "https://github.com/Jhonneg/jobagent-py",
    linkKind: "source",
    techStack: ["Python", "FastAPI", "LangChain", "PostgreSQL", "pgvector", "React"],
    description:
      "Personal job-search assistant that collects postings, scores them with an LLM and drafts tailored applications",
    anchorLink: "https://github.com/Jhonneg/jobagent-py",
    mediaUrl:
      "https://github.com/user-attachments/assets/e4b049cb-3614-41d6-ad47-654779e24bac",
  },
  {
    name: "Commandline Quiz game",
    sourceLink: "https://github.com/Jhonneg/python_trivia",
    linkKind: "source",
    techStack: ["Python", "Bash"],
    description: "Trivia quiz app built with Python and the http library",
    anchorLink: "https://github.com/Jhonneg/python_trivia",
    mediaUrl:
      "https://github.com/user-attachments/assets/721627a0-d506-4379-b543-c8a95593e157",
  },
  {
    name: "ReAct Agent",
    sourceLink: "https://github.com/Jhonneg/py-react",
    linkKind: "source",
    techStack: ["Python", "ChatGPT", "Jupyter Notebooks"],
    description:
      "Implementation of a simple ReAct agent using OpenAI's GPT models.",

    anchorLink: "https://github.com/Jhonneg/py-react",
    mediaUrl:
      "https://github.com/user-attachments/assets/8969cbac-c4d2-4681-8b75-8a32c10b40ab",
  },
  {
    name: "RAG App",
    sourceLink: "https://github.com/Jhonneg/py-rag",
    linkKind: "source",
    techStack: ["Python", "ChatGPT", "Streamlit", "Langchain", "Pinecone"],
    description:
      "A Retrieval-Augmented Generation pipeline built using Python, OpenAI, Langchain.",

    anchorLink: "https://github.com/Jhonneg/py-rag",
    mediaUrl:
      " https://github.com/user-attachments/assets/854c6cb5-f96e-4f12-a4bb-49464491a077",
  },
];
