import { ArrowRight, LockKeyhole } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro'
import { ProjectVisual } from '../components/ProjectVisual'
import { projects } from '../data/portfolio'

const filters = ['All', ...new Set(projects.map((project) => project.category))] as const

export function ProjectsPage() {
  const [params, setParams] = useSearchParams()
  const filter = filters.find((item) => item === params.get('category')) ?? 'All'
  const visible = filter === 'All' ? projects : projects.filter((project) => project.category === filter)

  return <>
    <PageIntro eyebrow="" title="Projects">
      <p>Production systems, prototypes, and research. Each case explains what I worked on, what came out of it, and what the interactive model illustrates.</p>
    </PageIntro>
    <section className="project-index shell">
      <div className="project-filters" aria-label="Filter projects">
        {filters.map((item) => <button type="button" aria-pressed={filter === item} className={filter === item ? 'active' : undefined} onClick={() => setParams(item === 'All' ? {} : { category: item }, { replace: true })} key={item}>{item}</button>)}
      </div>
      <div className="project-grid">
        {visible.map((project) => <Link className="project-tile" to={'/projects/' + project.slug} state={{ projectsSearch: params.toString() }} key={project.slug}>
          <ProjectVisual kind={project.visual} accent={project.accent} compact />
          <div className="project-tile__line"><span>{project.status}</span><span>{project.visibility === 'Private' ? <LockKeyhole aria-label="Private source" /> : null}{project.period}</span></div>
          <h2>{project.title}</h2>
          <div className="project-role">{project.role}</div>
          <p>{project.summary}</p>
          <div className="project-tile__footer"><span>{project.stack.slice(0, 3).join(' · ')}</span><span>Case study <ArrowRight aria-hidden="true" /></span></div>
        </Link>)}
      </div>
    </section>
  </>
}


