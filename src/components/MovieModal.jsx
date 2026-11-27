import { useEffect } from 'react'
export default function MovieModal({ movie, onClose }) {
  useEffect(() => {
    const h = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Закрыть">×</button>
        <div className="poster" style={{ '--h': movie.hue }}>
          <b>{movie.emoji}</b><span>{movie.title}</span>
        </div>
        <div className="info">
          <small>{movie.day ? `Окошко № ${movie.day}` : 'Случайная находка 🎲'}</small>
          <h2>{movie.title}</h2>
          <p className="meta">{movie.year} · {movie.genre}</p>
          <p>{movie.desc}</p>
          <a className="btn gold" href={movie.url} target="_blank" rel="noopener noreferrer">▶ Смотреть фильм</a>
          <p className="hint">Откроется страница фильма на Кинопоиске, где указаны легальные онлайн-кинотеатры.</p>
          <button className="btn ghost" onClick={onClose}>Вернуться к календарю</button>
        </div>
      </div>
    </div>
  )
}
