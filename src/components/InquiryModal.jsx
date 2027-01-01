import { useState } from 'react'
import './InquiryModal.css'

function InquiryModal({ onClose, onSubmit }) {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (name.trim().length < 2) return setError('Введите имя (не менее 2 символов).')
    if (contact.trim().length < 5) return setError('Укажите телефон или электронную почту.')
    if (text.trim().length < 10) return setError('Опишите задачу минимум в 10 символах.')
    setError('')
    setSending(true)
    try {
      await onSubmit({ name: name.trim(), contact: contact.trim(), text: text.trim() })
      setSent(true)
    } catch (submitError) {
      setError(submitError.message || 'Не удалось сохранить заявку.')
    } finally {
      setSending(false)
    }
  }

  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className="review-modal inquiry-modal" role="dialog" aria-modal="true" aria-labelledby="inquiry-title">
      <button className="modal-close" onClick={onClose} aria-label="Закрыть">×</button>
      {sent ? <div className="inquiry-success" role="status">
        <span className="section-kicker">ЗАЯВКА СОХРАНЕНА</span>
        <h2 id="inquiry-title">Спасибо, {name}!</h2>
        <p className="modal-description">Мы получили описание проекта и свяжемся с вами по указанному контакту.</p>
        <button className="primary-button modal-submit" onClick={onClose}>Хорошо <span>↗</span></button>
      </div> : <>
        <span className="section-kicker">РАССКАЖИТЕ О СВОЕЙ ИДЕЕ</span>
        <h2 id="inquiry-title">Обсудить проект</h2>
        <p className="modal-description">Оставьте контакты и пару слов о задаче — мы ответим и обсудим следующие шаги.</p>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="inquiry-name">Ваше имя</label>
          <input id="inquiry-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Например, Анна" maxLength={60} autoFocus />
          <label htmlFor="inquiry-contact">Телефон или электронная почта</label>
          <input id="inquiry-contact" value={contact} onChange={(event) => setContact(event.target.value)} placeholder="Как с вами связаться" maxLength={120} />
          <label htmlFor="inquiry-text">Что нужно сделать?</label>
          <textarea id="inquiry-text" value={text} onChange={(event) => setText(event.target.value)} placeholder="Коротко опишите ваш проект" rows="5" maxLength={1200} />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="primary-button modal-submit" disabled={sending}>{sending ? 'Отправляем…' : 'Отправить заявку'} <span>↗</span></button>
        </form>
      </>}
    </section>
  </div>
}

export default InquiryModal
