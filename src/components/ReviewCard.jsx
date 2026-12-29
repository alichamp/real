import './ReviewCard.css'

function ReviewCard({ review }) {
  const date = review.date ? new Date(review.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
  return <article className="review-card"><div className="review-stars" aria-label="Пять звёзд">★★★★★</div><p className="review-text">«{review.text}»</p><div className="review-author"><div className="review-avatar">{review.name.trim().charAt(0).toUpperCase()}</div><div><strong>{review.name}</strong><span>{date}</span></div><span className="review-quote">“</span></div></article>
}

export default ReviewCard
