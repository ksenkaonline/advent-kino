export default function DayCard({ day, isOpen, onClick }) {
  return (
    <button className={'card' + (isOpen ? ' opened' : '')} onClick={onClick}
      aria-label={`День ${day}${isOpen ? ', открыт' : ''}`} style={{ '--d': (day % 7) * 0.3 + 's' }}>
      <span className="ribbon" />
      <span className="num">{day}</span>
      {isOpen && <span className="star">★</span>}
    </button>
  )
}
