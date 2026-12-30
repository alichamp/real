import projects from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'
import './ProjectsPage.css'

function ProjectsPage({ onOpenInquiry }) {
  return <main className="page-shell projects-page"><div className="page-intro"><span className="section-kicker">НАША ПРАКТИКА · 2024—2026</span><h1>Проекты с<br />характером<span>.</span></h1><p>Выбираем задачу, вникаем в детали и собираем цифровой продукт под реальные сценарии людей.</p></div><div className="projects-toolbar"><span>ИЗБРАННЫЕ КЕЙСЫ</span><span>01 — 0{projects.length}</span></div><div className="project-grid">{projects.map((project) => <ProjectCard project={project} key={project.slug} />)}</div><div className="projects-cta"><div><span className="section-kicker">ЕСТЬ ИДЕЯ?</span><h2>Давайте создадим<br />следующий кейс вместе.</h2></div><button className="primary-button" type="button" onClick={onOpenInquiry}>Обсудить проект <span>↗</span></button></div></main>
}

export default ProjectsPage
