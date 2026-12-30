import { useEffect, useState } from 'react'
import AboutPage from './pages/AboutPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ProjectDetailPage from './pages/ProjectDetailPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import projects from './data/projects.js'
import InquiryModal from './components/InquiryModal.jsx'
import ReviewModal from './components/ReviewModal.jsx'
import './App.css'

const initialRoute = () => window.location.hash.slice(1) || 'home'

function App() {
  const [route, setRoute] = useState(initialRoute)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reviewOpen, setReviewOpen] = useState(false)
  const [inquiryOpen, setInquiryOpen] = useState(false)

  useEffect(() => {
    const syncRoute = () => setRoute(initialRoute())
    window.addEventListener('hashchange', syncRoute)
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route])

  useEffect(() => {
    let active = true
    async function loadReviews() {
      try {
        const response = await fetch('http://localhost:3001/reviews')
        if (!response.ok) throw new Error('Reviews server unavailable')
        const data = await response.json()
        if (active) setReviews(data)
      } catch {
        try {
          const response = await fetch(`${import.meta.env.BASE_URL}db.json`)
          if (!response.ok) throw new Error('Reviews unavailable')
          const data = await response.json()
          if (active) setReviews(data.reviews ?? [])
        } catch {
          if (active) setError('Отзывы пока не удалось загрузить.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }
    loadReviews()
    return () => { active = false }
  }, [])

  async function submitReview(review) {
    const response = await fetch('http://localhost:3001/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...review, date: new Date().toISOString() }),
    })
    if (!response.ok) throw new Error('Could not submit review')
    const created = await response.json()
    setReviews((current) => [created, ...current])
    setReviewOpen(false)
  }

  async function submitInquiry(inquiry) {
    const response = await fetch('http://localhost:3001/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...inquiry, date: new Date().toISOString() }),
    })
    if (!response.ok) throw new Error('Could not submit inquiry')
    return response.json()
  }

  const detailSlug = route.startsWith('projects/') ? route.slice('projects/'.length) : ''
  const detailProject = projects.find((project) => project.slug === detailSlug)
  const page = detailSlug
    ? detailProject
      ? <ProjectDetailPage project={detailProject} onOpenInquiry={() => setInquiryOpen(true)} />
      : <ProjectsPage />
    : route === 'projects'
      ? <ProjectsPage onOpenInquiry={() => setInquiryOpen(true)} />
      : route === 'about'
        ? <AboutPage reviews={reviews} loading={loading} error={error} onOpenReview={() => setReviewOpen(true)} />
        : <HomePage />

  return <>
    <header className="topbar">
      <a className="brand" href="#home" aria-label="NOVA Digital — главная"><span className="brand-mark">N</span>NOVA<span className="brand-dot">.</span></a>
      <nav aria-label="Основная навигация">
        <a href="#home">Главная</a>
        <a href="#projects">Проекты</a>
        <a href="#about">О нас</a>
      </nav>
      <button className="header-contact" type="button" onClick={() => setInquiryOpen(true)}>Обсудить проект <span>↗</span></button>
    </header>
    {page}
    <footer className="footer">
      <a className="brand" href="#home"><span className="brand-mark">N</span>NOVA<span className="brand-dot">.</span></a>
      <span>ЦИФРОВЫЕ ПРОДУКТЫ · МОСКВА</span>
      <a href="mailto:hello@nova.digital">hello@nova.digital</a>
    </footer>
    {reviewOpen && <ReviewModal onClose={() => setReviewOpen(false)} onSubmit={submitReview} />}
    {inquiryOpen && <InquiryModal onClose={() => setInquiryOpen(false)} onSubmit={submitInquiry} />}
  </>
}

export default App
