const colors = ['#e8c872', '#b3243b', '#f6ead0', '#3f8f5f']
export default function Garland() {
  return (
    <div className="garland" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <i key={i} style={{ background: colors[i % 4], animationDelay: (i % 6) * 0.35 + 's', color: colors[i % 4] }} />
      ))}
    </div>
  )
}
