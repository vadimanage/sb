import { useState, useEffect } from 'react'
import { ArrowRight, Mic, Brain, FileText, Sparkles, CheckCircle2, Play } from 'lucide-react'

const typingPhrases = [
  'meeting recordings',
  'interviews & podcasts',
  'lectures & webinars',
  'voice memos',
  'conference calls',
]

function WaveVisualizer() {
  return (
    <div className="flex items-end gap-1 h-14">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="wave-bar"
          style={{
            height: `${[20, 35, 28, 45, 32, 50, 38, 42, 25, 30, 18, 40][i]}px`
          }}
        />
      ))}
    </div>
  )
}

function FloatingCard({ children, className }) {
  return (
    <div className={`absolute glass-card shadow-2xl px-4 py-3 flex items-center gap-3 text-sm font-medium animate-float ${className}`}>
      {children}
    </div>
  )
}

export default function Hero() {
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [showVideo, setShowVideo] = useState(false)

  useEffect(() => {
    const phrase = typingPhrases[phraseIdx]
    const speed = isDeleting ? 40 : 70

    const timeout = setTimeout(() => {
      if (!isDeleting && displayed === phrase) {
        setTimeout(() => setIsDeleting(true), 1800)
        return
      }
      if (isDeleting && displayed === '') {
        setIsDeleting(false)
        setPhraseIdx((i) => (i + 1) % typingPhrases.length)
        return
      }
      setDisplayed(prev =>
        isDeleting ? prev.slice(0, -1) : phrase.slice(0, prev.length + 1)
      )
    }, speed)

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, phraseIdx])

  return (
    <section className="relative min-h-screen hero-bg grid-pattern flex flex-col items-center justify-center px-6 pt-24 pb-20 overflow-hidden">
      {/* Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="animate-slide-up flex justify-center mb-8">
          <span className="section-tag">
            <Sparkles size={14} className="text-indigo-400" />
            AI-Powered Internal Knowledge Engine
            <span className="bg-indigo-500/20 text-indigo-300 text-xs px-2 py-0.5 rounded-full font-semibold">NEW</span>
          </span>
        </div>

        {/* Headline */}
        <h1 className="animate-slide-up delay-100 text-5xl md:text-7xl font-black leading-[1.05] tracking-tight mb-6">
          Your AI Agent That<br />
          <span className="gradient-text">Never Forgets</span><br />
          <span className="text-white/80 text-4xl md:text-5xl font-bold">
            a Single Word
          </span>
        </h1>

        {/* Subheadline with typewriter */}
        <p className="animate-slide-up delay-200 text-lg md:text-xl text-white/[0.55] max-w-2xl mx-auto mb-10 leading-relaxed">
          SecondBrain listens, transcribes, and summarises your{' '}
          <span className="text-white/90 font-semibold">
            {displayed}
            <span className="cursor-blink text-indigo-400">|</span>
          </span>{' '}
          — so your team focuses on decisions, not note-taking.
        </p>

        {/* CTA buttons */}
        <div className="animate-slide-up delay-300 flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button className="btn-primary !text-base !px-9 !py-4">
            Start Free Trial
            <ArrowRight size={18} />
          </button>
          <button
            className="btn-secondary !text-base !px-9 !py-4 group"
            onClick={() => setShowVideo(true)}
          >
            <div className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-indigo-600/30 flex items-center justify-center transition-colors">
              <Play size={14} className="text-white ml-0.5" fill="white" />
            </div>
            Watch Demo (2 min)
          </button>
        </div>

        {/* Trust pills */}
        <div className="animate-fade-in delay-500 flex flex-wrap items-center justify-center gap-4 text-sm text-white/[0.45] mb-20">
          {['No credit card required', 'On-premise available', 'GDPR compliant', '98% accuracy'].map(item => (
            <span key={item} className="flex items-center gap-1.5">
              <CheckCircle2 size={13} className="text-emerald-400" />
              {item}
            </span>
          ))}
        </div>

        {/* Hero visual */}
        <div className="animate-fade-in delay-700 relative max-w-4xl mx-auto">
          <div className="glass-card gradient-border video-glow rounded-3xl overflow-hidden p-6 md:p-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* Input: Audio */}
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500/20 to-orange-500/20 border border-rose-500/20 flex items-center justify-center">
                  <Mic size={28} className="text-rose-400" />
                </div>
                <p className="text-white/50 text-xs uppercase tracking-widest font-semibold">Audio Input</p>
                <WaveVisualizer />
                <p className="text-white/70 text-sm">MP3, WAV, FLAC, M4A +5 more</p>
              </div>

              {/* Middle: Brain */}
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-600/30 to-purple-600/30 border border-indigo-500/30 flex items-center justify-center animate-pulse-glow">
                  <Brain size={36} className="text-indigo-300" />
                </div>
                <p className="text-white/50 text-xs uppercase tracking-widest font-semibold">SecondBrain AI</p>
                <div className="space-y-2 w-full">
                  {['Transcribing…', 'Analysing…', 'Summarising…'].map((step, i) => (
                    <div key={step} className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2">
                      <div
                        className="w-1.5 h-1.5 rounded-full bg-indigo-400"
                        style={{ animation: `pulse 1.5s ${i * 0.5}s ease-in-out infinite` }}
                      />
                      <span className="text-xs text-white/60">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Output: Summary */}
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/20 flex items-center justify-center">
                  <FileText size={28} className="text-emerald-400" />
                </div>
                <p className="text-white/50 text-xs uppercase tracking-widest font-semibold">Smart Summary</p>
                <div className="space-y-2 w-full text-left">
                  {[
                    { label: 'Key Points', color: 'bg-indigo-500/20 text-indigo-300' },
                    { label: 'Action Items', color: 'bg-emerald-500/20 text-emerald-300' },
                    { label: 'Decisions', color: 'bg-purple-500/20 text-purple-300' },
                  ].map(({ label, color }) => (
                    <div key={label} className={`text-xs px-3 py-2 rounded-lg font-medium ${color}`}>
                      ✦ {label} extracted
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <FloatingCard className="-top-4 -left-4 md:-left-12" style={{ animationDelay: '0s' }}>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
              <Mic size={16} className="text-indigo-400" />
            </div>
            <div>
              <div className="text-white text-xs font-bold">Live transcription</div>
              <div className="text-white/50 text-xs">98% accuracy</div>
            </div>
          </FloatingCard>

          <FloatingCard className="-bottom-4 -right-4 md:-right-12" style={{ animationDelay: '2s' }}>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
              <Sparkles size={16} className="text-emerald-400" />
            </div>
            <div>
              <div className="text-white text-xs font-bold">Summary ready</div>
              <div className="text-white/50 text-xs">3× faster than real-time</div>
            </div>
          </FloatingCard>
        </div>
      </div>

      {/* Video modal */}
      {showVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowVideo(false)}
        >
          <div
            className="w-full max-w-3xl glass-card rounded-2xl overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <span className="text-white font-semibold">SecondBrain — Product Demo</span>
              <button onClick={() => setShowVideo(false)} className="text-white/50 hover:text-white transition-colors">✕</button>
            </div>
            <div className="aspect-video bg-gradient-to-br from-indigo-900/40 to-purple-900/40 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mx-auto">
                  <Play size={32} className="text-white ml-2" fill="white" />
                </div>
                <p className="text-white/60 text-sm">Demo video would play here</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
