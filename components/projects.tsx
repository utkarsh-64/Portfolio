"use client"

import type React from "react"
import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { motion } from "framer-motion"
import {
  BarChart3,
  Bot,
  Boxes,
  Brain,
  ExternalLink,
  FileText,
  Github,
  HeartPulse,
  Landmark,
  MessagesSquare,
  Music,
  PiggyBank,
  SearchCheck,
  Shapes,
  Trophy,
  X,
  type LucideIcon,
} from "lucide-react"
import { Clue } from "@/components/clues"
import EvidenceStrings from "@/components/evidence-strings"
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
    title: "Non-Voice AI Quality Audit Platform",
    description:
      "An AI pipeline that audits email replies on customer support cases, whether written by a bot or a human agent, against a weighted quality checklist.",
    date: "December 2026",
    category: "Generative AI",
    technologies: ["Python", "Gemini", "Pandas", "Trino", "MySQL", "Excel"],
    features: [
      "Separate audit criteria for bot and human replies, with weighted scoring and critical-failure rules",
      "Quotes cited by the model are checked against the original email before a critical failure counts",
      "Invalid responses are retried, and uncertain cases are flagged for human review",
      "Scheduled runs that can resume after an interruption, with results saved to MySQL and Excel reports",
    ],
    status: "Completed",
  },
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

// Photograph for each exhibit, matched on the start of the project title
const photos: [string, LucideIcon][] = [
  ["Non-Voice", SearchCheck],
  ["Retirement", PiggyBank],
  ["Agentic", Bot],
  ["Mental Health", MessagesSquare],
  ["Interactive 3D", Boxes],
  ["Data2Model", Brain],
  ["Vizquery", BarChart3],
  ["Axion", FileText],
  ["Hindustani", Music],
  ["Loan", Landmark],
  ["BDM", BarChart3],
  ["Sportans", Trophy],
  ["Health Insurance", HeartPulse],
]

// Tint of the photograph, by category
const tints: Record<string, string> = {
  "Generative AI": "#5f2230",
  "Machine Learning": "#1f4a4a",
  "Natural Language Processing": "#66461a",
  Vision: "#3c3f63",
  "Web Development": "#38502b",
  "Data Analysis": "#573a56",
  "Data Science": "#274766",
}

// How far each card hangs from straight, so the board looks pinned by hand
const tilts = [-3, 2.2, -1.2, 3.4, -2.4, 1.6, -3.6, 2.8, -0.8, 3, -2, 1.2, -3.2]
const drops = [0, 22, 6, 30, 10, 26, 2, 18, 32, 4, 24, 12, 28]

// Built from the projects themselves, so a filter never comes up empty
const categories = [
  { name: "All", count: projects.length },
  ...[...new Set(projects.map((project) => project.category))].map((name) => ({
    name,
    count: projects.filter((project) => project.category === name).length,
  })),
]

const photoOf = (project: Project) => photos.find(([start]) => project.title.startsWith(start))?.[1] ?? Shapes
const tintOf = (project: Project) =>
  `radial-gradient(circle at 30% 20%, rgb(255 235 190 / 0.4), transparent 60%), ${tints[project.category] ?? "#3a3a3a"}`

/** The face of a card: the same on the board and on the front of the file it turns into. */
function CardFace({ project }: { project: Project }) {
  const Photo = photoOf(project)
  return (
    <>
      <span className="grid aspect-[4/3] place-items-center" style={{ background: tintOf(project) }}>
        <Photo aria-hidden="true" strokeWidth={1.1} className="h-1/2 w-1/2 text-paper" />
      </span>
      <span className="mt-3 block font-display text-lg leading-[1.12] sm:text-xl">{project.title}</span>
      <span className="mt-2 block font-type text-xs leading-4 text-ink/80">
        <span className="box-decoration-clone px-1.5 py-0.5 leading-5 text-paper" style={{ backgroundColor: tints[project.category] }}>
          {project.category}
        </span>
        <span className="mt-1.5 block">{project.date}</span>
      </span>
    </>
  )
}

/** Lines the file up with a card on the board, so the turning animation starts and ends exactly there. */
function alignWithCard(file: HTMLElement, card: HTMLElement) {
  const box = card.getBoundingClientRect()
  const { a, b } = new DOMMatrix(getComputedStyle(card).transform)
  const cardScale = Math.hypot(a, b)
  const { clientWidth, clientHeight } = document.documentElement
  // The card is drawn as tall as the file, so only the width differs, which the turn hides
  const scale = (card.offsetHeight * cardScale) / file.offsetHeight
  const vars = {
    "--card-x": `${box.left + box.width / 2 - clientWidth / 2}px`,
    "--card-y": `${box.top + box.height / 2 - clientHeight / 2}px`,
    "--card-tilt": `${Math.atan2(b, a)}rad`,
    "--card-scale": `${scale}`,
    "--front-scale": `${file.offsetHeight / card.offsetHeight}`,
    "--front-width": `${card.offsetWidth}px`,
  }
  for (const [name, value] of Object.entries(vars)) file.style.setProperty(name, value)
}

/** Sits in the file and runs before its first paint, once its height is known. */
function LiftCard({ cardRef }: { cardRef: React.RefObject<HTMLButtonElement | null> }) {
  const ref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const file = ref.current?.closest<HTMLElement>(".file")
    if (!file || !cardRef.current) return
    alignWithCard(file, cardRef.current)
    cardRef.current.style.visibility = "hidden" // it has left the board; its pin stays
  }, [cardRef])
  return <span ref={ref} hidden />
}

/** Kept apart from the open file, so opening one does not re-render the whole board mid-animation. */
const Cards = memo(function Cards({
  activeCategory,
  boardRef,
  onOpen,
}: {
  activeCategory: string
  boardRef: React.RefObject<HTMLDivElement | null>
  onOpen: (index: number, card: HTMLButtonElement) => void
}) {
  const dragged = useRef(false)

  // Mouse only: on touch screens dragging a card would stop the page from scrolling
  const [canDrag, setCanDrag] = useState(false)
  useEffect(() => setCanDrag(window.matchMedia("(pointer: fine)").matches), [])

  return (
    <ul className="relative mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-8 md:grid-cols-3 lg:mt-10 lg:grid-cols-4 lg:gap-x-12 xl:grid-cols-5">
      {projects.map((item, index) => {
        const match = activeCategory === "All" || item.category === activeCategory
        return (
          <li
            key={item.title}
            className={cn("transition-opacity duration-300", !match && "opacity-25 max-md:hidden")}
            style={{ paddingTop: drops[index % drops.length] }}
          >
            <motion.button
              type="button"
              drag={canDrag}
              dragConstraints={boardRef}
              dragElastic={0.08}
              dragTransition={{ bounceStiffness: 300, bounceDamping: 30, power: 0.12 }}
              onDragStart={() => {
                dragged.current = true
              }}
              onClick={(event) => {
                // The click that ends a drag should not open the file
                if (!dragged.current) onOpen(index, event.currentTarget)
                dragged.current = false
              }}
              onPointerDown={() => {
                dragged.current = false
              }}
              initial={{ rotate: tilts[index % tilts.length] * 5, y: -70 }}
              whileInView={{ rotate: tilts[index % tilts.length], y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ type: "spring", stiffness: 130, damping: 12, delay: (index % 5) * 0.06 }}
              whileHover={{ scale: 1.05, zIndex: 25 }}
              whileDrag={{ scale: 1.08, zIndex: 25, cursor: "grabbing" }}
              className="paper relative block w-full p-2.5 pb-4 text-left [transform-origin:50%_0] sm:p-3"
            >
              <span
                data-pin={index}
                className="visible absolute left-1/2 top-1 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff9c86,#b3201c_45%,#5e0f0d)] shadow-[2px_4px_4px_rgb(0_0_0/0.45)]"
              />
              <CardFace project={item} />
            </motion.button>
          </li>
        )
      })}
    </ul>
  )
})

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const boardRef = useRef<HTMLDivElement>(null)
  const fileRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLButtonElement>(null)

  const open = useCallback((index: number, card: HTMLButtonElement) => {
    cardRef.current = card
    setAway(true)
    setOpenIndex(index)
  }, [])

  const close = () => {
    // The page may have been resized since the file was opened
    if (fileRef.current && cardRef.current) alignWithCard(fileRef.current, cardRef.current)
    setOpenIndex(null)
  }

  // The card is back on the board once the file has finished turning over
  const [away, setAway] = useState(false)
  const onLanded = (event: Event) => {
    event.preventDefault()
    if (cardRef.current) cardRef.current.style.visibility = ""
    cardRef.current?.focus({ preventScroll: true })
    setAway(false)
  }

  // Kept while the dialog animates out
  const lastOpen = useRef(0)
  if (openIndex !== null) lastOpen.current = openIndex
  const project = projects[lastOpen.current]

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="cork relative border-y-[14px] border-[#3a2413] py-16 text-ink shadow-[inset_0_10px_40px_rgb(0_0_0/0.55)] sm:py-20"
    >
      <div ref={boardRef} className="on-paper relative mx-auto max-w-[96rem] px-4 sm:px-8">
        <div className="paper relative max-w-3xl -rotate-1 px-6 py-7 sm:px-10">
          <h2 id="projects-title" className="font-display text-[clamp(2.2rem,5.5vw,4.25rem)] leading-none">
            Projects on the evidence board
          </h2>
          <p className="mt-4 text-lg">
            Open a card to read its file<span className="hidden [@media(pointer:fine)]:inline">, or drag it to test a theory</span>.
          </p>
        </div>

        <blockquote className="paper absolute right-10 top-4 hidden w-[21rem] rotate-2 px-8 py-7 2xl:right-24 xl:block">
          <p className="font-display text-2xl italic leading-snug">
            “It is a capital mistake to theorise before one has data.”
          </p>
          <footer className="mt-3 font-type text-sm">A Scandal in Bohemia</footer>
        </blockquote>

        <div role="group" aria-labelledby="filter-title" className="relative mt-10 lg:mt-12">
          <h3 id="filter-title" className="font-display text-2xl sm:text-3xl">
            Filter by category
          </h3>
          <div className="mt-3 flex flex-wrap gap-2 sm:gap-3">
            {categories.map(({ name, count }) => {
              const active = activeCategory === name
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(name)}
                  style={active ? undefined : { backgroundColor: tints[name] ?? "#1d1712" }}
                  className={cn(
                    "flex min-h-11 items-center gap-2.5 rounded-l-full rounded-r-sm py-2 pl-3 pr-3.5 text-left font-type text-sm leading-tight shadow-[0_5px_10px_-2px_rgb(0_0_0/0.55)] transition-[transform,background-color,color] duration-200 sm:text-base",
                    active ? "-translate-y-0.5 bg-paper text-ink outline outline-[3px] outline-blood" : "text-paper hover:-translate-y-0.5",
                  )}
                >
                  {/* The punched hole of an evidence tag */}
                  <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-cork shadow-[inset_0_1px_2px_rgb(0_0_0/0.7)]" />
                  {name}
                  <span className="opacity-80">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        <Cards activeCategory={activeCategory} boardRef={boardRef} onOpen={open} />

        <Clue id="paw" className="absolute bottom-0 right-[6%] w-16 rotate-[24deg] opacity-45 hover:opacity-80 sm:w-24">
          <svg viewBox="0 0 100 100" aria-hidden="true" fill="#2a1407">
            <path d="M50 48c16 0 30 16 30 30 0 12-10 16-18 13-8-3-16-3-24 0-8 3-18-1-18-13 0-14 14-30 30-30Z" />
            <ellipse cx="18" cy="46" rx="9" ry="13" transform="rotate(-24 18 46)" />
            <ellipse cx="38" cy="24" rx="9.5" ry="15" transform="rotate(-8 38 24)" />
            <ellipse cx="63" cy="24" rx="9.5" ry="15" transform="rotate(8 63 24)" />
            <ellipse cx="83" cy="46" rx="9" ry="13" transform="rotate(24 83 46)" />
          </svg>
        </Clue>

        <EvidenceStrings boardRef={boardRef} paused={away} />
      </div>

      <Dialog.Root open={openIndex !== null} onOpenChange={(isOpen) => !isOpen && close()}>
        <Dialog.Portal>
          <Dialog.Overlay className="file-backdrop fixed inset-0 z-[70] bg-black/75" />
          <Dialog.Content
            ref={fileRef}
            onCloseAutoFocus={onLanded}
            className="file on-paper fixed inset-0 z-[71] m-auto h-fit w-[min(94vw,44rem)]"
          >
            <LiftCard cardRef={cardRef} />
            <div aria-hidden="true" className="file-front paper p-2.5 pb-4 sm:p-3">
              <CardFace project={project} />
            </div>
            <div className="file-back paper relative flex max-h-[88svh]">
            <Dialog.Close aria-label="Close file" className="absolute right-4 top-4 z-10 p-2 transition-colors hover:text-blood">
              <X className="h-6 w-6" />
            </Dialog.Close>
            <div className="min-w-0 flex-1 overflow-y-auto p-6 sm:p-11">
              <p className="pr-10 font-type text-sm">
                Exhibit {lastOpen.current + 1}. {project.category}, {project.date}
              </p>
              <Dialog.Title className="mt-3 text-balance font-display text-3xl leading-tight sm:text-[2.6rem]">
                {project.title}
              </Dialog.Title>
              <Dialog.Description className="mt-4 text-lg leading-relaxed">{project.description}</Dialog.Description>

              <h3 className="mt-7 font-display text-2xl">Findings</h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-blood">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <h3 className="mt-7 font-display text-2xl">Instruments used</h3>
              <p className="mt-2 font-type">{project.technologies.join(", ")}</p>

              {(project.link || project.github) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-ink px-5 py-3 font-bold text-paper transition-colors hover:bg-blood"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 border-2 border-ink px-5 py-3 font-bold transition-colors hover:border-blood hover:text-blood"
                    >
                      <Github className="h-4 w-4" />
                      Source code
                    </a>
                  )}
                </div>
              )}
            </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  )
}
