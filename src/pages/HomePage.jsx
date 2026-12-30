import projects from '../data/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'

const services = [
  { number: '01', icon: '⌘', title: 'Веб-разработка', text: 'Создаём быстрые сайты и веб-сервисы, которыми удобно пользоваться.' },
  { number: '02', icon: '◈', title: 'Мобильные приложения', text: 'Помогаем вашему продукту быть рядом с клиентом на любом устройстве.' },
  { number: '03', icon: '↗', title: 'Цифровая стратегия', text: 'Находим точки роста и превращаем идеи в понятный план действий.' },
]

function HomePage() {
  return <>
    <section className="hero" id="home"><div className="hero-copy"><div className="eyebrow"><span className="live-dot" /> ЦИФРОВАЯ КОМАНДА · МОСКВА</div><h1>Делаем<br />сложное <span>простым.</span></h1><p className="hero-lead">Проектируем и создаём цифровые продукты, которые помогают бизнесу двигаться вперёд.</p><a className="primary-button" href="#projects">Смотреть проекты <span>↗</span></a><div className="hero-note"><span className="note-line" /> С 2018 года превращаем идеи в работающие решения</div></div><div className="hero-index">01 <span>—</span> 03</div></section>
    <section className="services section-wrap" id="services"><div className="section-heading"><div><span className="section-kicker">ЧТО МЫ ДЕЛАЕМ</span><h2>Ваш следующий шаг<br />начинается здесь.</h2></div><p>Собираем нужных специалистов под задачу и проходим путь от первой идеи до готового продукта.</p></div><div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="service-top"><span>{service.number} / 03</span><span className="service-icon">{service.icon}</span></div><h3>{service.title}</h3><p>{service.text}</p><a href="mailto:hello@nova.digital" aria-label={`Узнать об услуге «${service.title}»`}>↗</a></article>)}</div></section>
    <section className="featured-projects section-wrap"><div className="section-heading"><div><span className="section-kicker">ИЗБРАННЫЕ РАБОТЫ</span><h2>Идеи, которые<br />стали продуктами.</h2></div><a className="text-link light-link" href="#projects">Все проекты <span>↗</span></a></div><div className="project-grid project-grid--featured">{projects.slice(0, 3).map((project) => <ProjectCard project={project} key={project.slug} />)}</div></section>
  </>
}

export default HomePage
