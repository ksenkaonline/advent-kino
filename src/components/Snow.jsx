const flakes = Array.from({ length: 40 }, (_, i) => ({
  left: (i * 37) % 100, size: 4 + (i % 5) * 2, dur: 8 + (i % 7) * 2, delay: -((i * 1.7) % 12),
}))
export default function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <i key={i} style={{ left: f.left + '%', width: f.size, height: f.size, animationDuration: f.dur + 's', animationDelay: f.delay + 's' }} />
      ))}
    </div>
  )
}
