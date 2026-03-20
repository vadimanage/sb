import { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize2, Brain, Mic, FileText, Users, Clock, Shield, Sparkles } from 'lucide-react'

const benefits = [
  {
    icon: Mic,
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    title: 'Real-time Speech-to-Text',
    desc: 'Every word captured instantly with 98% accuracy — even with multiple speakers and domain-specific terminology.',
  },
  {
    icon: Brain,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
    title: 'AI-Powered Summarisation',
    desc: 'Intelligent extraction of key decisions, action items, and insights. Get a full briefing in 30 seconds.',
  },
  {
    icon: Clock,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    title: 'Save 4+ Hours Per Week',
    desc: 'Stop typing notes during meetings. SecondBrain handles everything so your team stays engaged.',
  },
  {
    icon: Shield,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    title: 'On-Premise & GDPR Ready',
    desc: 'Deploy on your own servers. Your data never leaves your infrastructure. Full compliance guaranteed.',
  },
  {
    icon: Users,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
    title: 'Built for Teams',
    desc: 'Shared knowledge base, role-based access, and collaboration tools that scale with your organisation.',
  },
  {
    icon: FileText,
    color: 'text-teal-400',
    bg: 'bg-teal-500/10',
    border: 'border-teal-500/20',
    title: 'Searchable Archive',
    desc: 'Every transcript indexed and searchable. Find any conversation, quote, or decision in seconds.',
  },
]

// Demo transcript lines that auto-play
const transcriptLines = [
  { time: '0:04', speaker: 'Alex', text: "Let's kick off with Q3 targets. We need to hit 2M ARR by September." },
  { time: '0:18', speaker: 'Maria', text: 'I think we should prioritise enterprise accounts — higher ACV, faster close.' },
  { time: '0:31', speaker: 'Alex', text: 'Agreed. James, can you put together a list of top 20 enterprise prospects?' },
  { time: '0:45', speaker: 'James', text: "Sure, I'll have it ready by end of week. Should include LinkedIn signals?" },
  { time: '0:58', speaker: 'Maria', text: 'Yes, and add intent data from our CRM.' },
]

const summaryItems = [
  { label: 'Decision', color: 'text-indigo-300 bg-indigo-500/10 border-indigo-500/20', text: 'Prioritise enterprise accounts for Q3 growth' },
  { label: 'Action', color: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20', text: 'James: Top-20 prospect list by Friday' },
  { label: 'Action', color: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20', text: 'Include LinkedIn signals + CRM intent data' },
  { label: 'Goal', color: 'text-amber-300 bg-amber-500/10 border-amber-500/20', text: '$2M ARR by September 2026' },
]

function LiveDemo() {
  const [step, setStep] = useState(0)
  const [showSummary, setShowSummary] = useState(false)
  const [running, setRunning] = useState(false)
  const timerRef = useRef(null)

  const startDemo = () => {
    setStep(0)
    setShowSummary(false)
    setRunning(true)
  }

  useEffect(() => {
    if (!running) return
    if (step < transcriptLines.length) {
      timerRef.current = setTimeout(() => setStep(s => s + 1), 900)
    } else {
      timerRef.current = setTimeout(() => {
        setShowSummary(true)
        setRunning(false)
      }, 800)
    }
    return () => clearTimeout(timerRef.current)
  }, [running, step])

  return (
    <div className="glass-card gradient-border rounded-2xl overflow-hidden">
      {/* Header bar */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-white/3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-rose-500/70" />
            <div className="w-3 h-3 rounded-full bg-amber-500/70" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
          </div>
          <span className="text-white/40 text-xs ml-2 font-mono">secondbrain — live session</span>
        </div>
        {running && (
          <div className="flex items-center gap-2 text-xs text-rose-400">
            <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            Recording
          </div>
        )}
      </div>

      <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[320px]">
        {/* Transcript column */}
        <div>
          <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-3">Live Transcript</p>
          <div className="space-y-2.5 min-h-[220px]">
            {step === 0 && !running && (
              <div className="flex items-center justify-center h-40 text-white/20 text-sm flex-col gap-3">
                <Mic size={28} className="text-white/10" />
                <span>Press "Run Demo" to see it in action</span>
              </div>
            )}
            {transcriptLines.slice(0, step).map((line, i) => (
              <div
                key={i}
                className="flex gap-2.5 animate-slide-up"
                style={{ opacity: 1 }}
              >
                <span className="text-white/[0.25] text-xs font-mono pt-0.5 shrink-0">{line.time}</span>
                <div>
                  <span className="text-indigo-400 text-xs font-semibold">{line.speaker}: </span>
                  <span className="text-white/[0.75] text-sm leading-relaxed">{line.text}</span>
                </div>
              </div>
            ))}
            {running && step < transcriptLines.length && (
              <div className="flex items-end gap-1 mt-1 ml-8">
                {[0, 1, 2].map(i => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-indigo-400"
                    style={{ animation: `pulse 1.2s ${i * 0.3}s ease-in-out infinite` }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Summary column */}
        <div>
          <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-3">AI Summary</p>
          {showSummary ? (
            <div className="space-y-2">
              {summaryItems.map(({ label, color, text }) => (
                <div key={text} className={`flex items-start gap-2.5 border rounded-lg px-3 py-2.5 animate-slide-up ${color}`}>
                  <span className={`text-xs font-bold uppercase tracking-wide shrink-0 mt-0.5`}>{label}</span>
                  <span className="text-white/80 text-sm leading-snug">{text}</span>
                </div>
              ))}
              <div className="mt-3 flex items-center gap-2 text-xs text-emerald-400">
                <Sparkles size={12} />
                Summary generated in 1.2s
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-40 text-white/20 text-sm flex-col gap-3">
              <Brain size={28} className="text-white/10" />
              <span>Summary appears after transcription</span>
            </div>
          )}
        </div>
      </div>

      <div className="px-5 pb-5">
        <button
          onClick={startDemo}
          disabled={running}
          className={`w-full py-3 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
            running
              ? 'bg-white/5 text-white/30 cursor-not-allowed'
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white hover:scale-[1.02]'
          }`}
        >
          <Play size={14} fill={running ? 'none' : 'currentColor'} />
          {running ? 'Running demo…' : step > 0 ? 'Run Again' : 'Run Live Demo'}
        </button>
      </div>
    </div>
  )
}

export default function VideoSection() {
  return (
    <section id="features" className="py-24 px-6 bg-gradient-to-b from-[#0f0f1f] to-[#0a0a14]">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="section-tag mb-5 inline-flex">
            <Sparkles size={13} className="text-indigo-400" />
            Why SecondBrain?
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight">
            Your meetings become<br />
            <span className="gradient-text">structured knowledge</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            SecondBrain's internal AI agent listens to your audio, transcribes every word, and delivers actionable summaries — automatically.
          </p>
        </div>

        {/* Live demo + benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">See it work — live</h3>
            <p className="text-white/[0.45] text-sm mb-6">Watch SecondBrain transcribe a meeting and generate a summary in real time.</p>
            <LiveDemo />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map(({ icon: Icon, color, bg, border, title, desc }) => (
              <div key={title} className="feature-card group">
                <div className={`w-10 h-10 rounded-xl ${bg} border ${border} flex items-center justify-center mb-4`}>
                  <Icon size={20} className={color} />
                </div>
                <h4 className="text-white font-semibold text-sm mb-2">{title}</h4>
                <p className="text-white/[0.45] text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
