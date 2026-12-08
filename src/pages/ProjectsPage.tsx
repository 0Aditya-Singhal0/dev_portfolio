import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/PageIntro'
import { ProjectVisual } from '../components/ProjectVisual'
import { projects } from '../data/portfolio'

const filters = ['All', ...new Set(projects.map((project) => project.category))] as const

export function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const visible = filter === 'All' ? projects : projects.filter((project) => project.category === filter)

  return <>
    <PageIntro eyebrow="Projects" title="Work you can walk into.">
      <p>Production systems, research prototypes, and product builds. Open a project to explore its decisions, limits, and interactive model.</p>
    </PageIntro>
    <section className="project-index shell">
      <div className="project-filters" aria-label="Filter projects">
        {filters.map((item) => <button type="button" aria-pressed={filter === item} className={filter === item ? 'active' : undefined} onClick={() => setFilter(item)} key={item}>{item}</button>)}
      </div>
      <div className="project-grid">
        {visible.map((project) => <Link className="project-tile" to={'/projects/' + project.slug} key={project.slug}>
          <ProjectVisual kind={project.visual} accent={project.accent} compact />
          <h2>{project.title}</h2>
          <p>{project.summary}</p>
          <div className="project-tile__footer"><span>{project.stack.slice(0, 3).join(' · ')}</span></div>
        </Link>)}
      </div>
      <div className="placeholder-card">
        <div><span>IN PROGRESS</span><h2>The next case study is taking shape.</h2><p>New work appears here only when the implementation and publication boundary are ready.</p></div>
        <div className="placeholder-grid" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div>
      </div>
    </section>
  </>
}


