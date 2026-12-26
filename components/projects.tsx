"use client"

import { useState } from "react"
import {
  BarChart3,
  Brain,
  ChevronDown,
  Code,
  ExternalLink,
  Eye,
  Github,
  LineChart,
  MessageCircle,
  Sparkles,
  type LucideIcon,
} from "lucide-react"
import { Chip, Collapse, Cover, Section } from "@/components/section"
import { cn } from "@/lib/utils"

type Project = {
  title: string
  description: string
  date: string
  category: string
  technologies: string[]
  features: string[]
  status: string
  github?: string
  link?: string
}

const projects: Project[] = [
  {
    title: "Retirement Planning & Portfolio Optimizer",
    description:
      "A financial planning system that uses mathematical optimization and ML to maximize retirement corpus based on user income, lifestyle and risk profile.",
    date: "March 2026",
    category: "Machine Learning",
    technologies: [
      "Python",
      "SciPy",
      "Pandas",
      "LangChain",
      "ChromaDB",
      "Plotly",
      "Streamlit",
      "Zerodha API",
      "AngelOne API",
      "Flask",
    ],
    features: [
      "Retirement corpus optimization based on income, lifestyle and risk profile",
      "RAG-based chatbot for personalized guidance",
      "Real-time portfolio monitoring via Zerodha (Kite Connect) and AngelOne APIs",
    ],
    status: "Completed",
  },
  {
    title: "Agentic Data Intelligence System",
    description:
      "An agentic system that answers natural language queries by gathering its own data and visualizing the results.",
    date: "July 2025",
    category: "Generative AI",
    technologies: ["Python", "SQL", "BeautifulSoup", "Plotly", "Pandas"],
    features: [
      "Autonomous scraping of web sources via BeautifulSoup",
      "SQL database querying",
      "Context-aware Plotly visualizations based on query intent",
    ],
    status: "Completed",
  },
  {
    title: "Mental Health Companion - Emotion Detection using NLP",
    description:
      "An AI-powered mental health chatbot that detects emotions from user text and generates empathetic responses, built on a fine-tuned DistilBERT model that achieves an 89% weighted F1-score.",
    date: "October 2025",
    category: "Natural Language Processing",
    technologies: [
      "Python",
      "DistilBERT",
      "Hugging Face Transformers",
      "Scikit-learn",
      "Flask",
      "NLTK",
      "Plotly",
      "JavaScript",
      "SQLite",
    ],
    features: [
      "Classification of 15+ emotions, fine-tuned on 35K+ text samples",
      "Dual model system allowing comparison between DistilBERT and Logistic Regression",
      "Empathetic response generation using AI and therapeutic templates",
      "Flask REST API pipeline with mood-based Plotly analytics",
      "Audio text-to-speech responses and a video recommendation module",
      "Conversation history storage using SQLite",
    ],
    status: "Completed",
    link: "https://nlpfrontend2.vercel.app/",
    github: "https://github.com/utkarsh-64/NLP_emotion_detection",
  },
  {
    title: "Interactive 3D Complex Objects Generator with MCP Server for Blender",
    description:
      "An AI-powered system and MCP server that converts natural language prompts into 3D scenes in Blender.",
    date: "September 2025",
    category: "Generative AI",
    technologies: ["Python", "Blender", "MCP Server", "LLM APIs", "Spatial Positioning Algorithms"],
    features: [
      "Natural language prompts to 3D scenes",
      "Intelligent spatial positioning",
      "Interactive refinement via MCP-based real-time communication",
    ],
    status: "Completed",
    github: "https://github.com/utkarsh-64/Blender-MCP-Agent",
  },
  {
    title: "Data2Model - No code ML Model Training Platform",
    description:
      "A comprehensive ML platform for training various machine learning models with just one click.",
    date: "March 2025",
    category: "Machine Learning",
    technologies: ["Python", "TensorFlow", "Streamlit", "Scikit-learn"],
    features: [
      "No-code model training interface",
      "Support for multiple ML algorithms",
      "User-friendly Streamlit UI",
      "Automated preprocessing and evaluation",
    ],
    status: "Completed",
    // link: "#",
    github: "https://github.com/utkarsh-64/Data2Model",
  },
  {
    title: "Vizquery - Data Explanation Model",
    description:
      "An application for data understanding and visualization with zero coding.",
    date: "April 2024",
    category: "Machine Learning",
    technologies: ["Python", "Flask", "React", "PostgreSQL", "MySQL", "Langchain", "TensorFlow"],
    features: [
      "Text preprocessing and tokenization",
      "Transformer-based deep learning architecture",
      "REST API integration with Flask",
    ],
    status: "Completed",
    link: "https://vizquery.vercel.app",
    github: "https://github.com/utkarsh-64/SQL-And-Data-Visualisation-Agent",
  },
  {
    title: "Axion AI",
    description:
      "An application to Summarize documents, schedule interviews and resume filtering.",
    date: "March 2024",
    category: "Vision",
    technologies: ["React", "PostgreSQL", "TensorFlow", "Python", "Flask", "Groq"],
    features: [
      "Document reader",
      "Interview Scheduler",
      "Resume Filtering"
    ],
    status: "Completed",
    link: "https://axion-ai-ten.vercel.app/",
    github: "https://github.com/utkarsh-64/Axion.AI",
  },
  {
    title: "Hindustani vs Carnatic Audio Classification",
    description:
      "Machine learning model for classifying Indian classical music styles using advanced audio processing techniques.",
    date: "November 2024",
    category: "Machine Learning",
    technologies: ["Python", "Librosa", "Scikit-learn", "Pandas", "Numpy"],
    features: [
      "Audio feature extraction and analysis",
      "Deep learning classification model",
      "High accuracy music style detection",
      "Real-time audio processing",
    ],
    status: "Completed",
    github: "https://github.com/utkarsh-64/Indian-vs.-Carnatic-music-Classification",
  },
  {
    title: "Loan Management System",
    description:
      "Full-stack web application for managing loan applications, approvals, and tracking with intuitive user interface.",
    date: "October 2024",
    category: "Web Development",
    technologies: ["MySQL", "Python", "Streamlit"],
    features: [
      "User authentication and authorization",
      "Loan application processing",
      "Payment tracking and management",
      "Administrative dashboard",
    ],
    status: "Completed",
    github:"https://github.com/utkarsh-64/Loan-Management-System",
    link:"https://loan-management-system.streamlit.app/"
  },
  {
    title: "BDM Capstone Data Analysis Project",
    description:
      "Comprehensive business data analysis project focusing on shop operations, customer behavior, and revenue optimization.",
    date: "February 2026",
    category: "Data Analysis",
    technologies: ["Pandas", "Tableau", "Excel"],
    features: [
      "Customer behavior analysis",
      "Sales trend identification",
      "Revenue optimization strategies",
      "Interactive business dashboards",
    ],
    status: "Completed",
    github:"https://github.com/utkarsh-64/BDM-Capstone-Project-IITM",
  },
  // {
  //   title: "Life Expectancy Prediction Using ML",
  //   description:
  //     "Predictive analytics model for estimating life expectancy based on various socio-economic and health factors.",
  //   date: "May 2024",
  //   category: "Predictive Analytics",
  //   technologies: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
  //   features: ["Multi-factor analysis", "Regression modeling", "Data visualization", "Statistical insights"],
  //   status: "Completed",
  //   github:"",
  //   link:""
  // },
  {
    title: "Sportans - Sports Analytics Platform",
    description:
      "A sports analytics platform providing data-driven insights for performance optimization and strategic decision making.",
    date: "July 2024",
    category: "Data Science",
    technologies: ["Python", "MySQL", "Streamlit", "PowerBI"],
    features: [
      "Real-time sports data analysis",
      "Interactive dashboards and visualizations",
      "Performance metrics tracking",
      "Strategic insights generation",
    ],
    status: "Completed",
    github:"https://github.com/utkarsh-64/Sportans",
    link:"https://sportans.streamlit.app/"
  },
  // {
  //   title: "Kyphosis Disease Prediction",
  //   description:
  //     "Medical AI application for predicting kyphosis disease occurrence using machine learning classification techniques.",
  //   date: "May 2024",
  //   category: "Medical AI",
  //   technologies: ["Python", "Scikit-learn", "XGBoost", "Matplotlib"],
  //   features: [
  //     "Medical data preprocessing",
  //     "Ensemble learning methods",
  //     "High-accuracy predictions",
  //     "Clinical decision support",
  //   ],
  //   status: "Completed",
  //   github:"https://github.com/utkarsh-64/Kyphosis-Disease-Prediction",
  //   //link:""
  // },
  // {
  //   title: "Customer Churn Analysis using PySpark",
  //   description:
  //     "Automated big data processing pipeline for churn prediction and large-scale ETL operations.",
  //   date: "February 2024",
  //   category: "Data",
  //   technologies: ["Apache Spark", "Airflow", "PostgreSQL", "Docker"],
  //   features: [
  //     "Distributed data handling with PySpark",
  //     "Scheduled ETL tasks using Airflow",
  //     "Relational data storage with PostgreSQL",
  //     "Containerized deployment using Docker",
  //   ],
  //   status: "Completed",
  //   //link: "#",
  //   github: "https://github.com/utkarsh-64/Customer-churn-analysis-using-PySpark",
  // },
  {
    title: "Health Insurance Amount Prediction",
    description:
      "A predictive model to estimate the health insurance claim amount based on user inputs and historical data.",
    date: "January 2024",
    category: "Machine Learning",
    technologies: ["Python", "Streamlit", "PowerBI", "Kaggle"],
    features: [
      "Regression-based prediction model",
      "Interactive Streamlit dashboard",
      "Data visualization with PowerBI",
      "Cleaned and processed dataset from Kaggle",
    ],
    status: "Completed",
    link: "https://insurance-prediction-model.streamlit.app/",
    github: "https://github.com/utkarsh-64/Health-Insurance-Prediction-Model",
  }
]

// Cover icon and colour for each project category
const covers: Record<string, { icon: LucideIcon; color: string }> = {
  "Machine Learning": { icon: Brain, color: "#1e3264" },
  "Natural Language Processing": { icon: MessageCircle, color: "#8c1932" },
  "Generative AI": { icon: Sparkles, color: "#5a3a8a" },
  Vision: { icon: Eye, color: "#7a4a00" },
  "Web Development": { icon: Code, color: "#006450" },
  "Data Analysis": { icon: BarChart3, color: "#503750" },
  "Data Science": { icon: LineChart, color: "#27566b" },
}
const defaultCover = { icon: Code, color: "#333333" }

// Built from the projects themselves, so a filter never comes up empty
const categories = ["All", ...new Set(projects.map((project) => project.category))]

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [openProject, setOpenProject] = useState<string | null>(null)

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory)

  return (
    <Section id="projects" title="Projects" description="Work spanning AI/ML, data science and web development.">
      <div role="group" aria-label="Filter projects" className="mb-4 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              activeCategory === category ? "bg-white text-black" : "bg-secondary hover:bg-[#333]",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <ol className="-mx-2 sm:-mx-4">
        {filteredProjects.map((project, index) => {
          const open = openProject === project.title
          const cover = covers[project.category] ?? defaultCover
          const detailsId = `project-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`

          return (
            <li key={project.title} className={cn("rounded-md transition-colors hover:bg-white/10", open && "bg-white/5")}>
              <div className="relative flex items-center gap-3 p-2 sm:gap-4 sm:px-4">
                <span className="hidden w-5 text-right tabular-nums text-muted-foreground sm:block">{index + 1}</span>
                <Cover {...cover} />
                <div className="min-w-0 flex-1">
                  <h3 className={cn("font-medium leading-snug", open && "text-primary")}>
                    {/* The ::after makes the whole row clickable */}
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={detailsId}
                      onClick={() => setOpenProject(open ? null : project.title)}
                      className="text-left after:absolute after:inset-0 after:rounded-md"
                    >
                      {project.title}
                    </button>
                  </h3>
                  <p className="text-sm text-muted-foreground">{project.category}</p>
                </div>
                <span className="hidden w-32 shrink-0 text-sm text-muted-foreground md:block">{project.date}</span>
                <div className="relative z-10 flex shrink-0 justify-end sm:w-20">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      title="Live demo"
                      className="p-2.5 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} source code`}
                      title="Source code"
                      className="p-2.5 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  )}
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "hidden h-5 w-5 shrink-0 text-muted-foreground transition-transform sm:block",
                    open && "rotate-180",
                  )}
                />
              </div>

              <Collapse id={detailsId} open={open}>
                <div className="space-y-4 px-2 pb-5 pt-2 sm:pl-[7.25rem] sm:pr-8">
                  <p className="max-w-2xl text-sm text-muted-foreground">
                    <span className="md:hidden">{project.date} • </span>
                    {project.description}
                  </p>
                  <ul className="max-w-2xl list-disc space-y-1 pl-4 text-sm text-muted-foreground marker:text-primary">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Chip key={tech}>{tech}</Chip>
                    ))}
                  </div>
                </div>
              </Collapse>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
