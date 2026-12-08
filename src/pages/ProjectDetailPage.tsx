import { ArrowLeft, ArrowRight, ArrowUpRight, LockKeyhole } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ProjectLab } from '../components/ProjectLab'
import { ProjectVisual } from '../components/ProjectVisual'
import { projects } from '../data/portfolio'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const { state } = useLocation()
  const search = typeof state?.projectsSearch === 'string' ? state.projectsSearch : ''
  const projectsUrl = search ? '/projects?' + search : '/projects'
  const projectIndex = projects.findIndex((item) => item.slug === slug)
  if (projectIndex < 0) return <section className="not-found shell">
    <h1>Project not found</h1>
    <p>This project may have moved. Browse the archive to find the current case studies.</p>
    <Link className="button button--primary" to="/projects">Browse projects <ArrowRight aria-hidden="true" /></Link>
  </section>
  const project = projects[projectIndex]
  const next = projects[(projectIndex + 1) % projects.length]

  return <>
    <article className="case-study">
      <header className="case-hero shell">
        <Link className="back-link" to={projectsUrl}><ArrowLeft aria-hidden="true" />Projects</Link>
        <div className="case-hero__grid">
          <div>
            <h1>{project.title}</h1>
            <p className="case-hero__lede">{project.description}</p>
            <div className="case-highlight">
              <p>{project.approach[0]}</p>
              <p><strong>{project.results[0]}</strong></p>
            </div>
            <nav className="case-jump" aria-label="In this case study">
              <a href="#case-results">Read the results</a>
              <a href="#project-model">Try the model</a>
            </nav>
            <div className="case-actions">
              {project.repo ? <a className="button button--primary" href={project.repo} target="_blank" rel="noreferrer">View public source <ArrowUpRight aria-hidden="true" /></a> : <span className="private-note"><LockKeyhole aria-hidden="true" />Source kept private</span>}
            </div>
          </div>
          <dl className="case-facts">
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>Status</dt><dd>{project.status}</dd></div>
            <div><dt>Period</dt><dd>{project.period}</dd></div>
            <div><dt>Source</dt><dd>{project.visibility}</dd></div>
          </dl>
        </div>
      </header>
      <div className="case-visual shell"><ProjectVisual kind={project.visual} accent={project.accent} /></div>
      <section className="case-metrics shell">
        {project.metrics.map((metric) => <div key={metric.label}><b>{metric.value}</b><span>{metric.label}</span></div>)}
      </section>
      <section className="case-content shell">
        <div className="case-block case-block--challenge"><p className="eyebrow">The problem</p><h2>{project.challenge}</h2></div>
        <div className="case-columns">
          <div><p className="eyebrow">What I did</p><ol>{project.approach.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></li>)}</ol></div>
          <div id="case-results"><h2>Results</h2><ul>{project.results.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <div className="stack-panel"><span>Working stack</span><div>{project.stack.map((item) => <i key={item}>{item}</i>)}</div></div>
      </section>
      <section id="project-model" className="shell">
        <h2>Interactive model</h2>
        <p className="model-note">This browser demo illustrates the concept. It runs independently of the project and displays illustrative values.</p>
        <ProjectLab kind={project.visual} accent={project.accent} />
      </section>
    </article>
    <Link className="next-project shell" to={'/projects/' + next.slug} state={state}><span>Next project</span><strong>{next.title}</strong><ArrowRight aria-hidden="true" /></Link>
  </>
}
