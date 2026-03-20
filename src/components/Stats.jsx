import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 98, suffix: '%', label: 'Transcription accuracy', sub: 'Neural network powered' },
  { value: 3, suffix: '×', label: 'Faster than real-time', sub: 'Avg processing speed' },
  { value: 12, suffix: '+', label: 'Audio formats supported', sub: 'MP3, WAV, FLAC and more' },
  { value: 500, suffix: 'K+', label: 'Hours transcribed', sub: 'Across all customers' },
]

function Counter({ end, suffix, duration = 1800 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          let start = 0
          const step = end / (duration / 16)
          const timer = setInterval(() => {
            start += step
            if (start >= end) {
              setCount(end)
              clearInterval(timer)
            } else {
              setCount(Math.floor(start))
            }
          }, 16)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="py-16 px-6 border-y border-white/5 bg-gradient-to-b from-[#0a0a14] to-[#0f0f1f]">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(({ value, suffix, label, sub }) => (
          <div key={label} className="text-center group">
            <div className="text-4xl md:text-5xl font-black mb-2 gradient-text">
              <Counter end={value} suffix={suffix} />
            </div>
            <div className="text-white/80 font-semibold text-sm md:text-base mb-1">{label}</div>
            <div className="text-white/[0.35] text-xs md:text-sm">{sub}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
