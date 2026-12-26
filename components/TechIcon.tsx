import React from 'react'
import {
  SiSpringboot,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiFlutter,
  SiDart,
  SiPython,
  SiDjango,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiSqlite,
  SiHtml5,
  SiTailwindcss,
  SiBootstrap,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiHibernate,
  SiJsonwebtokens,
  SiAngular,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiNginx,
  SiPrometheus,
  SiGrafana,
  SiFlyway,
  SiSpringsecurity,
  SiGithubactions,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiStreamlit,
  SiPytest,
  SiElectron,
  SiVite,
  SiFastapi,
  SiOllama,
  SiApachemaven,
  SiJunit5,
  SiMui,
} from 'react-icons/si'
import { FaJava, FaCss3Alt, FaAws } from 'react-icons/fa6'
import {
  Code2,
  Server,
  Workflow,
  ShieldCheck,
  Cpu,
  Radio,
  Zap,
  Mic,
  BrainCircuit,
} from 'lucide-react'

export interface TechMeta {
  label: string
  color: string
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>
  category?: 'language' | 'framework' | 'database' | 'cloud' | 'ai' | 'tool' | 'concept'
}

export const techRegistry: Record<string, TechMeta> = {
  // Programming Languages
  java: { label: 'Java', color: '#ED8B00', icon: FaJava, category: 'language' },
  javascript: { label: 'JavaScript', color: '#F7DF1E', icon: SiJavascript, category: 'language' },
  js: { label: 'JavaScript', color: '#F7DF1E', icon: SiJavascript, category: 'language' },
  typescript: { label: 'TypeScript', color: '#3178C6', icon: SiTypescript, category: 'language' },
  ts: { label: 'TypeScript', color: '#3178C6', icon: SiTypescript, category: 'language' },
  python: { label: 'Python', color: '#3776AB', icon: SiPython, category: 'language' },
  dart: { label: 'Dart', color: '#0175C2', icon: SiDart, category: 'language' },
  html5: { label: 'HTML5', color: '#E34F26', icon: SiHtml5, category: 'language' },
  html: { label: 'HTML5', color: '#E34F26', icon: SiHtml5, category: 'language' },
  css3: { label: 'CSS3', color: '#1572B6', icon: FaCss3Alt, category: 'language' },
  css: { label: 'CSS3', color: '#1572B6', icon: FaCss3Alt, category: 'language' },

  // Frameworks & Libraries
  'spring boot': { label: 'Spring Boot', color: '#6DB33F', icon: SiSpringboot, category: 'framework' },
  springboot: { label: 'Spring Boot', color: '#6DB33F', icon: SiSpringboot, category: 'framework' },
  spring: { label: 'Spring Boot', color: '#6DB33F', icon: SiSpringboot, category: 'framework' },
  'spring security': { label: 'Spring Security', color: '#6DB33F', icon: SiSpringsecurity, category: 'framework' },
  'react.js': { label: 'React.js', color: '#61DAFB', icon: SiReact, category: 'framework' },
  react: { label: 'React.js', color: '#61DAFB', icon: SiReact, category: 'framework' },
  'next.js': { label: 'Next.js', color: '#000000', icon: SiNextdotjs, category: 'framework' },
  nextjs: { label: 'Next.js', color: '#000000', icon: SiNextdotjs, category: 'framework' },
  flutter: { label: 'Flutter', color: '#02569B', icon: SiFlutter, category: 'framework' },
  django: { label: 'Django', color: '#44B78B', icon: SiDjango, category: 'framework' },
  fastapi: { label: 'FastAPI', color: '#009688', icon: SiFastapi, category: 'framework' },
  'node.js': { label: 'Node.js', color: '#5FA04E', icon: SiNodedotjs, category: 'framework' },
  nodejs: { label: 'Node.js', color: '#5FA04E', icon: SiNodedotjs, category: 'framework' },
  node: { label: 'Node.js', color: '#5FA04E', icon: SiNodedotjs, category: 'framework' },
  express: { label: 'Express', color: '#737373', icon: SiExpress, category: 'framework' },
  hibernate: { label: 'Hibernate / JPA', color: '#8A9AA3', icon: SiHibernate, category: 'framework' },
  jpa: { label: 'Jakarta JPA', color: '#8A9AA3', icon: SiHibernate, category: 'framework' },
  'tailwind css': { label: 'Tailwind CSS', color: '#06B6D4', icon: SiTailwindcss, category: 'framework' },
  tailwind: { label: 'Tailwind CSS', color: '#06B6D4', icon: SiTailwindcss, category: 'framework' },
  'material ui': { label: 'Material UI', color: '#007FFF', icon: SiMui, category: 'framework' },
  mui: { label: 'Material UI', color: '#007FFF', icon: SiMui, category: 'framework' },
  bootstrap: { label: 'Bootstrap', color: '#7952B3', icon: SiBootstrap, category: 'framework' },
  angular: { label: 'Angular', color: '#DD0031', icon: SiAngular, category: 'framework' },
  electron: { label: 'Electron', color: '#47848F', icon: SiElectron, category: 'framework' },
  vite: { label: 'Vite', color: '#646CFF', icon: SiVite, category: 'tool' },
  maven: { label: 'Maven', color: '#C71A36', icon: SiApachemaven, category: 'tool' },
  junit: { label: 'JUnit 5', color: '#25A162', icon: SiJunit5, category: 'tool' },
  pytest: { label: 'Pytest', color: '#0A9EDC', icon: SiPytest, category: 'tool' },

  // AI / ML & Data Science
  'scikit-learn': { label: 'Scikit-learn', color: '#F7931E', icon: SiScikitlearn, category: 'ai' },
  sklearn: { label: 'Scikit-learn', color: '#F7931E', icon: SiScikitlearn, category: 'ai' },
  pandas: { label: 'Pandas', color: '#150458', icon: SiPandas, category: 'ai' },
  numpy: { label: 'NumPy', color: '#4DABCF', icon: SiNumpy, category: 'ai' },
  streamlit: { label: 'Streamlit', color: '#FF4B4B', icon: SiStreamlit, category: 'ai' },
  ollama: { label: 'Ollama', color: '#000000', icon: SiOllama, category: 'ai' },
  'faster-whisper': { label: 'faster-whisper', color: '#06B6D4', icon: Mic, category: 'ai' },
  'piper tts': { label: 'Piper TTS', color: '#8B5CF6', icon: BrainCircuit, category: 'ai' },

  // Databases & Migrations
  mysql: { label: 'MySQL', color: '#4479A1', icon: SiMysql, category: 'database' },
  mongodb: { label: 'MongoDB', color: '#47A248', icon: SiMongodb, category: 'database' },
  sqlite: { label: 'SQLite', color: '#38BDF8', icon: SiSqlite, category: 'database' },
  postgresql: { label: 'PostgreSQL', color: '#336791', icon: SiPostgresql, category: 'database' },
  postgres: { label: 'PostgreSQL', color: '#336791', icon: SiPostgresql, category: 'database' },
  redis: { label: 'Redis', color: '#DC382D', icon: SiRedis, category: 'database' },
  flyway: { label: 'Flyway', color: '#CC0200', icon: SiFlyway, category: 'database' },

  // Cloud, Containers & Observability
  docker: { label: 'Docker', color: '#2496ED', icon: SiDocker, category: 'cloud' },
  aws: { label: 'AWS', color: '#FF9900', icon: FaAws, category: 'cloud' },
  nginx: { label: 'Nginx', color: '#009639', icon: SiNginx, category: 'cloud' },
  prometheus: { label: 'Prometheus', color: '#E6522C', icon: SiPrometheus, category: 'cloud' },
  grafana: { label: 'Grafana', color: '#F46800', icon: SiGrafana, category: 'cloud' },
  'github actions': { label: 'GitHub Actions', color: '#2088FF', icon: SiGithubactions, category: 'cloud' },

  // Tools & Security
  git: { label: 'Git', color: '#F05032', icon: SiGit, category: 'tool' },
  github: { label: 'GitHub', color: '#6e5494', icon: SiGithub, category: 'tool' },
  postman: { label: 'Postman', color: '#FF6C37', icon: SiPostman, category: 'tool' },
  vercel: { label: 'Vercel', color: '#000000', icon: SiVercel, category: 'tool' },
  jwt: { label: 'JWT', color: '#D63AFF', icon: SiJsonwebtokens, category: 'tool' },
  'jwt authentication': { label: 'JWT Auth', color: '#D63AFF', icon: SiJsonwebtokens, category: 'tool' },

  // Real-time, APIs & Concepts
  'django channels': { label: 'Django Channels', color: '#44B78B', icon: Zap, category: 'framework' },
  channels: { label: 'Django Channels', color: '#44B78B', icon: Zap, category: 'framework' },
  websockets: { label: 'WebSockets', color: '#06B6D4', icon: Radio, category: 'concept' },
  websocket: { label: 'WebSockets', color: '#06B6D4', icon: Radio, category: 'concept' },
  'django rest framework': { label: 'Django REST', color: '#A30000', icon: Server, category: 'framework' },
  drf: { label: 'Django REST', color: '#A30000', icon: Server, category: 'framework' },
  'restful apis': { label: 'RESTful APIs', color: '#38BDF8', icon: Server, category: 'concept' },
  'rest apis': { label: 'REST APIs', color: '#38BDF8', icon: Server, category: 'concept' },
  'rest api': { label: 'REST API', color: '#38BDF8', icon: Server, category: 'concept' },
  'json api integration': { label: 'JSON APIs', color: '#F59E0B', icon: Cpu, category: 'concept' },
  'agile / scrum': { label: 'Agile / Scrum', color: '#10B981', icon: Workflow, category: 'concept' },
  agile: { label: 'Agile', color: '#10B981', icon: Workflow, category: 'concept' },
  sdlc: { label: 'SDLC', color: '#6366F1', icon: ShieldCheck, category: 'concept' },
}

export function getTechMeta(name: string): TechMeta {
  const normalized = name.toLowerCase().trim()
  if (techRegistry[normalized]) {
    return techRegistry[normalized]
  }

  for (const [key, meta] of Object.entries(techRegistry)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return meta
    }
  }

  return {
    label: name,
    color: '#6366f1',
    icon: Code2,
    category: 'concept',
  }
}

interface TechIconProps {
  name: string
  className?: string
  colored?: boolean
  style?: React.CSSProperties
}

export default function TechIcon({
  name,
  className = 'w-3.5 h-3.5',
  colored = true,
  style = {},
}: TechIconProps) {
  const meta = getTechMeta(name)
  const IconComponent = meta.icon

  // Monochrome icons adapt automatically between light and dark themes
  const isMonochrome = meta.color === '#000000' || meta.color === '#150458'
  const customStyle: React.CSSProperties = {
    ...style,
    color: colored ? (isMonochrome ? undefined : meta.color) : undefined,
  }

  return (
    <IconComponent
      className={`${className} shrink-0 transition-transform ${
        isMonochrome ? 'text-slate-900 dark:text-slate-100' : ''
      }`}
      style={customStyle}
    />
  )
}
