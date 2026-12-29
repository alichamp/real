import { useEffect, useState } from 'react'
import reviewDatabase from '../db.json'
import './App.css'
import ReviewCard from './components/ReviewCard.jsx'
import ReviewModal from './components/ReviewModal.jsx'

const API = 'http://localhost:3001/reviews'

const services = [
  { number: '01', icon: '⌘', title: 'Веб-разработка', text: 'Создаём быстрые сайты и веб-сервисы, которыми удобно пользоваться.' },
  { number: '02', icon: '◈', title: 'Мобильные приложения', text: 'Помогаем вашему продукту быть рядом с клиентом на любом устройстве.' },
  { number: '03', icon: '↗', title: 'Цифровая стратегия', text: 'Находим точки роста и превращаем идеи в понятный план действий.' },
]

function App() {
  const [reviews, setReviews] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(API)
      .then((response) => {
        if (!response.ok) throw new Error('Не удалось загрузить отзывы')
        return response.json()
      })
      .then(setReviews)
      .catch(() => {
        setReviews(reviewDatabase.reviews)
        setError('')
      })
      .finally(() => setLoading(false))
  }, [])

  async function addReview(review) {
    const response = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...review, date: new Date().toISOString() }),
    })
    if (!response.ok) throw new Error('Не удалось отправить отзыв')
    const savedReview = await response.json()
    setReviews((current) => [savedReview, ...current])
    setModalOpen(false)
  }

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="NOVA — на главную"><span className="brand-mark">n</span>nova<span className="brand-dot">.</span></a>
        <nav aria-label="Основная навигация"><a href="#services">Услуги</a><a href="#about">О нас</a><a href="#reviews">Отзывы</a></nav>
        <a className="header-contact" href="mailto:hello@nova.digital">Обсудить проект <span>↗</span></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy"><div className="eyebrow"><span className="live-dot" /> ЦИФРОВАЯ КОМАНДА · МОСКВА</div>
            <h1>Делаем<br />сложное <span>простым.</span></h1>
            <p className="hero-lead">Проектируем и создаём цифровые продукты, которые помогают бизнесу двигаться вперёд.</p>
            <a className="primary-button" href="#services">Чем мы помогаем <span>↓</span></a>
            <div className="hero-note"><span className="note-line" /> С 2018 года превращаем идеи в работающие решения</div>
          </div>
          <div className="hero-index">01 <span>—</span> 03</div>
        </section>

        <section className="services section-wrap" id="services">
          <div className="section-heading"><div><span className="section-kicker">ЧТО МЫ ДЕЛАЕМ</span><h2>Ваш следующий шаг<br />начинается здесь.</h2></div><p>Собираем нужных специалистов под задачу и проходим путь от первой идеи до готового продукта.</p></div>
          <div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}><div className="service-top"><span>{service.number} / 03</span><span className="service-icon">{service.icon}</span></div><h3>{service.title}</h3><p>{service.text}</p><a href="mailto:hello@nova.digital" aria-label={`Узнать об услуге «${service.title}»`}>↗</a></article>)}</div>
        </section>

        <section className="about" id="about"><div className="about-inner"><span className="section-kicker">МЫ — NOVA DIGITAL</span><div className="about-main"><h2>Хорошие технологии<br />начинаются с <span>людей.</span></h2><div><p>Мы — независимая команда дизайнеров, разработчиков и стратегов. Вместе с клиентами создаём решения, которые работают сегодня и готовы к завтра.</p><a href="mailto:hello@nova.digital" className="text-link">Расскажите о своей идее <span>↗</span></a></div></div><div className="stats"><div><strong>8<span>+</span></strong><small>лет в цифровой среде</small></div><div><strong>64</strong><small>запущенных проекта</small></div><div><strong>12</strong><small>специалистов в команде</small></div></div></div></section>

        <section className="reviews section-wrap" id="reviews"><div className="reviews-heading"><div><span className="section-kicker">СЛОВА КЛИЕНТОВ</span><h2>Доверие — это<br />тоже результат.</h2></div><button className="outline-button" onClick={() => setModalOpen(true)}>Оставить отзыв <span>↗</span></button></div>
          {loading ? <p className="reviews-state">Загружаем отзывы…</p> : error ? <p className="reviews-state error-state">{error}</p> : reviews.length ? <div className="review-grid">{reviews.map((review) => <ReviewCard review={review} key={review.id} />)}</div> : <p className="reviews-state">Пока отзывов нет. Будем рады вашему!</p>}
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">n</span>nova<span className="brand-dot">.</span></a><span>© NOVA DIGITAL, 2026</span><a href="mailto:hello@nova.digital">HELLO@NOVA.DIGITAL ↗</a></footer>
      {modalOpen && <ReviewModal onClose={() => setModalOpen(false)} onSubmit={addReview} />}
    </>
  )
}

export default App
