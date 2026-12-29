import { useState } from 'react'
import './ReviewModal.css'

function ReviewModal({ onClose, onSubmit }) {
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (name.trim().length < 2) return setError('Введите имя (не менее 2 символов).')
    if (text.trim().length < 10) return setError('Отзыв должен содержать не менее 10 символов.')
    setError('')
    setSending(true)
    try { await onSubmit({ name: name.trim(), text: text.trim() }) }
    catch { setError('Не получилось отправить отзыв. Проверьте, запущен ли json-server.') }
    finally { setSending(false) }
  }

  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="review-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={onClose} aria-label="Закрыть">×</button><span className="section-kicker">ВАШЕ МНЕНИЕ ВАЖНО</span><h2 id="modal-title">Оставить отзыв</h2><p className="modal-description">Расскажите, как прошла наша совместная работа.</p><form onSubmit={handleSubmit} noValidate><label htmlFor="review-name">Ваше имя</label><input id="review-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Например, Анна" maxLength={60} autoFocus /><label htmlFor="review-text">Текст отзыва</label><textarea id="review-text" value={text} onChange={(event) => setText(event.target.value)} placeholder="Поделитесь впечатлениями…" rows="5" maxLength={600} />{error && <p className="form-error" role="alert">{error}</p>}<button className="primary-button modal-submit" disabled={sending}>{sending ? 'Отправляем…' : 'Отправить отзыв'} <span>↗</span></button></form></section></div>
}

export default ReviewModal
