import { useMemo, useState } from 'react'
import Layout from '../components/Layout'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import TechBadge from '../components/TechBadge'
import { GithubIcon } from '../components/Icons'
import { portfolioData, ProjectCategory, ProjectDetail } from '../data/portfolio'
import {
  Layers,
  Rocket,
  CheckCircle2,
  Server,
  Smartphone,
  ShieldAlert,
  Sparkles,
  ExternalLink,
  Zap,
  Cloud,
  BrainCircuit,
  Terminal,
  Search,
  X,
} from 'lucide-react'

type FilterTab = 'All' | ProjectCategory

const filterTabs: { id: FilterTab; label: string }[] = [
  { id: 'All', label: 'All Projects' },
  { id: 'Cloud / DevOps', label: 'Cloud & DevOps' },
  { id: 'AI / ML', label: 'AI & ML' },
  { id: 'Full-Stack', label: 'Full-Stack & Mobile' },
  { id: 'Java Systems', label: 'Java Systems' },
  { id: 'Web', label: 'Web Apps' },
]

function getCategoryIcon(category: ProjectCategory, categoryLabel: string) {
  if (category === 'Cloud / DevOps') return Cloud
  if (category === 'AI / ML') return BrainCircuit
  if (category === 'Java Systems') return Terminal
  if (categoryLabel.includes('Mobile')) return Smartphone
  if (categoryLabel.includes('Real-Time')) return Zap
  return Server
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState<FilterTab>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null)

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterTab, number> = {
      All: portfolioData.projects.length,
      'Cloud / DevOps': 0,
      'AI / ML': 0,
      'Full-Stack': 0,
      'Java Systems': 0,
      Web: 0,
    }
    for (const p of portfolioData.projects) {
      counts[p.category] += 1
    }
    return counts
  }, [])

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return portfolioData.projects.filter((project) => {
      const matchesTab = activeTab === 'All' || project.category === activeTab
      if (!matchesTab) return false
      if (!query) return true
      return (
        project.name.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.categoryLabel.toLowerCase().includes(query) ||
        project.stack.some((s) => s.toLowerCase().includes(query))
      )
    })
  }, [activeTab, searchQuery])

  const resetFilters = () => {
    setActiveTab('All')
    setSearchQuery('')
  }

  return (
    <Layout
      title="Engineering Projects — Pratap Solat"
      description="Detailed case studies, architectural blueprints, and source repositories for 10 software engineering projects built by Pratap Solat."
    >
      {/* Header Section */}
      <section className="py-6 space-y-5">
        <div className="section-kicker">
          <Rocket className="w-3.5 h-3.5" />
          <span>Production Portfolio · {portfolioData.projects.length} Projects</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured <span className="gradient-text">Engineering Projects</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Cloud CI/CD pipelines, local-first AI assistants, ML analytics dashboards, full-stack platforms, and Core Java persistence systems.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by tech (Docker, Java, AI…)"
              aria-label="Search projects by title or technology"
              className="w-full rounded-xl border border-slate-200/90 bg-white/90 py-2.5 pl-10 pr-9 text-xs text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-white/[0.1] dark:bg-[#0e1322] dark:text-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Tabs with Live Counts */}
        <div className="pt-1 flex flex-wrap items-center gap-2">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${isActive
                    ? 'bg-brand-600 text-white shadow-glow-sm scale-[1.03]'
                    : 'bg-white/90 dark:bg-[#0e1322] text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-white/[0.08] hover:border-brand-400/50 hover:text-brand-600 dark:hover:text-brand-300'
                  }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500 dark:bg-white/[0.06] dark:text-slate-400'
                    }`}
                >
                  {categoryCounts[tab.id]}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-6">
        {filteredProjects.length === 0 ? (
          <div className="glass-panel rounded-3xl p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              No projects match &ldquo;{searchQuery}&rdquo; in {activeTab}.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Try searching for Java, Python, Spring Boot, React, Docker, or reset filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white hover:bg-brand-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((p, idx) => (
              <ProjectCard
                key={p.id}
                title={p.name}
                description={p.summary}
                tech={p.stack}
                githubUrl={p.links.github}
                demoUrl={p.links.demo}
                metric={p.metric}
                category={p.categoryLabel}
                image={p.image}
                previewTone={idx % 3 === 0 ? 'violet' : idx % 3 === 1 ? 'cyan' : 'emerald'}
                onViewDetails={() => setSelectedProject(p)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Detailed Technical Breakdown Section */}
      {filteredProjects.length > 0 && (
        <section className="py-12 space-y-10">
          <div className="border-b border-slate-200/80 dark:border-white/[0.08] pb-4 space-y-1">
            <div className="section-kicker">
              <Layers className="w-4 h-4 text-brand-500" />
              <span>Architectural Deep Dive</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              System Design & Execution Breakdown
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              A granular examination of problem spaces, engineering decisions, and measurable outcomes across {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'project' : 'projects'}.
            </p>
          </div>

          <div className="space-y-8">
            {filteredProjects.map((project) => {
              const CategoryIcon = getCategoryIcon(project.category, project.categoryLabel)
              return (
                <article
                  key={project.id}
                  id={project.id}
                  className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-white/[0.08] scroll-mt-24 space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-white/[0.06] pb-4">
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-brand-600 dark:text-brand-400 font-semibold">
                        {project.categoryLabel}
                        {project.year ? ` · ${project.year}` : ''}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                        <CategoryIcon className="w-5 h-5 text-accent-cyan shrink-0" />
                        <span>{project.name}</span>
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900 font-semibold">
                        {project.metric}
                      </span>
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-300 transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Repo</span>
                        </a>
                      )}
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg border border-emerald-300/60 dark:border-emerald-700/60 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors shadow-glow-sm"
                      >
                        Case Study
                      </button>
                    </div>
                  </div>

                  {/* Interface Screenshot / Visual Preview */}
                  {project.image && (
                    <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/[0.08] shadow-md bg-slate-950/40 group">
                      <img
                        src={project.image}
                        alt={`${project.name} System Interface Preview`}
                        className="w-full h-auto max-h-[380px] sm:max-h-[440px] object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 pointer-events-none">
                        <span className="text-xs text-white/90 font-mono font-medium bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                          System UI & Workflow Architecture Preview
                        </span>
                      </div>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400">
                        <ShieldAlert className="w-3.5 h-3.5" />
                        <span>Challenge Addressed</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {project.challenge}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Engineering Solution</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
                      Key Milestones & Highlights
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {project.highlights.map((h, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-slate-100/70 dark:bg-[#070a13]/70 border border-slate-200/80 dark:border-white/[0.06] text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech stack & Status */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-slate-400 font-mono mr-1">Stack:</span>
                      {project.stack.map((t) => (
                        <TechBadge key={t} name={t} size="xs" />
                      ))}
                    </div>

                    <div className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                      {project.links.statusNote}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      )}

      {/* Case Study Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </Layout>
  )
}
