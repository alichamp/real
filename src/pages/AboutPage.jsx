import { useState } from 'react'
import ReviewCard from '../components/ReviewCard.jsx'
import './AboutPage.css'

function AboutPage({ reviews, loading, error, onOpenReview }) {
  const [activeTab, setActiveTab] = useState('подход')
  const tabs = {
    подход: 'Сначала разбираемся в задаче и контексте. Затем собираем небольшой план, показываем ранние варианты и регулярно сверяемся с командой клиента.',
    команда: 'Дизайнеры, инженеры и стратеги работают вместе с самого начала. Это помогает учитывать и пользовательский опыт, и техническую сторону продукта.',
    результат: 'После запуска мы остаёмся рядом: смотрим на обратную связь, помогаем команде разобраться с продуктом и планируем следующий шаг.',
  }
  return <main className="page-shell about-page"><section className="about-page-lead"><span className="section-kicker">КОМАНДА NOVA DIGITAL</span><h1>Хорошие технологии<br />начинаются с <span>людей.</span></h1><p>Мы — независимая цифровая команда. Помогаем компаниям превращать сложные задачи в понятные и полезные продукты.</p></section><section className="about-story"><div className="story-photo" role="img" aria-label="Светлый современный офис цифровой команды"><span>WORKING TOGETHER · MOSCOW</span></div><div className="story-content"><span className="section-kicker">КАК МЫ РАБОТАЕМ</span><h2>Сильный продукт —<br />это общая работа.</h2><div className="approach-tabs" role="tablist" aria-label="О команде"><div>{Object.keys(tabs).map((tab) => <button className={activeTab === tab ? 'active' : ''} key={tab} onClick={() => setActiveTab(tab)} role="tab" aria-selected={activeTab === tab}>{tab}</button>)}</div><p role="tabpanel">{tabs[activeTab]}</p></div></div></section><div className="stats about-stats"><div><strong>8<span>+</span></strong><small>лет в цифровой среде</small></div><div><strong>64</strong><small>запущенных проекта</small></div><div><strong>12</strong><small>специалистов в команде</small></div></div><section className="reviews" id="reviews"><div className="reviews-heading"><div><span className="section-kicker">СЛОВА КЛИЕНТОВ</span><h2>Доверие — это<br />тоже результат.</h2></div><button className="outline-button" onClick={onOpenReview}>Оставить отзыв <span>↗</span></button></div>{loading ? <p className="reviews-state">Загружаем отзывы…</p> : error ? <p className="reviews-state error-state">{error}</p> : reviews.length ? <div className="review-grid">{reviews.map((review) => <ReviewCard review={review} key={review.id} />)}</div> : <p className="reviews-state">Пока отзывов нет. Будем рады вашему!</p>}</section></main>
}

export default AboutPage
