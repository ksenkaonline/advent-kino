import { useEffect, useState } from 'react'
import { MOVIES, EXTRA } from './movies.js'
import Snow from './components/Snow.jsx'
import Garland from './components/Garland.jsx'
import DayCard from './components/DayCard.jsx'
import MovieModal from './components/MovieModal.jsx'

const KEY = 'advent-kino-opened'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }

export default function App() {
  const [opened, setOpened] = useState(load)
  const [active, setActive] = useState(null)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(opened)) } catch {} }, [opened])

  const open = (day) => {
    setOpened((o) => (o.includes(day) ? o : [...o, day]))
    setActive(MOVIES[day - 1])
  }
  const [seen, setSeen] = useState([])
  const random = () => {
    let pool = EXTRA.filter((m) => !seen.includes(m.title))
    let next = seen
    if (!pool.length) { pool = EXTRA; next = [] }
    const m = pool[Math.floor(Math.random() * pool.length)]
    setSeen([...next, m.title])
    setActive(m)
  }
  const pct = Math.round((opened.length / 31) * 100)

  return (
    <>
      <Snow />
      <Garland />
      <main className="page">
        <header className="hero">
          <h1>31 день до Нового года</h1>
          <p>Каждый день — маленькое зимнее чудо и новый фильм для уютного вечера</p>
          <div className="toolbar">
            <button className="btn gold" onClick={random}>🎲 Случайный фильм</button>
            <div className="progress" aria-label="Прогресс">
              <span>Открыто {opened.length} из 31</span>
              <div className="bar"><i style={{ width: pct + '%' }} /></div>
            </div>
          </div>
        </header>
        <section className="grid">
          {MOVIES.map((m) => (
            <DayCard key={m.day} day={m.day} isOpen={opened.includes(m.day)} onClick={() => open(m.day)} />
          ))}
        </section>
        <footer>Пусть декабрь будет похож на любимый новогодний фильм ✨</footer>
      </main>
      {active && <MovieModal movie={active} onClose={() => setActive(null)} />}
    </>
  )
}
