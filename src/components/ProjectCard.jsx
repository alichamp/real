import './ProjectCard.css'

function ProjectCard({ project }) {
  return (
    <a className="project-card" href={`#projects/${project.slug}`} style={{ '--project-accent': project.accent }}>
      <div className={`project-cover project-cover--${project.theme}`} aria-hidden="true">
        <div className="cover-topline"><span>{project.mark}</span><span>{project.year} <b>↗</b></span></div>
        <div className="cover-device"><div className="device-top"><i /><i /><i /></div><div className="device-content"><span className="device-label">{project.category.split(' · ')[0]}</span><strong>{project.title}</strong><div className="device-chart"><i /><i /><i /><i /><i /><i /></div><div className="device-foot"><span /><span /><span /></div></div></div>
        <span className="cover-orbit" />
      </div>
      <div className="project-card-copy"><div><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p></div><span className="project-arrow" aria-hidden="true">↗</span></div>
    </a>
  )
}

export default ProjectCard
