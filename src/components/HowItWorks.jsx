import { Upload, Brain, FileText, Share2, ArrowDown, Sparkles } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Upload,
    color: 'from-indigo-500 to-blue-600',
    title: 'Upload or Record',
    desc: 'Drop any audio or video file — MP3, WAV, FLAC, M4A, OGG, AAC, AIFF, AMR — or connect a live microphone feed. Works with meeting recordings, voice memos, and video calls.',
    detail: ['12+ formats supported', 'Live recording mode', 'Batch processing'],
  },
  {
    number: '02',
    icon: Brain,
    color: 'from-purple-500 to-indigo-600',
    title: 'AI Processes Everything',
    desc: "SecondBrain's neural engine transcribes speech with 98% accuracy, identifies speakers, adds intelligent punctuation, and generates timecode-linked text — in 3x faster than real-time.",
    detail: ['Speaker diarisation', 'Auto punctuation', '3x faster than real-time'],
  },
  {
    number: '03',
    icon: FileText,
    color: 'from-emerald-500 to-teal-600',
    title: 'Get Actionable Summaries',
    desc: 'The AI agent extracts key decisions, action items, topics, and insights. Every summary is structured, searchable, and linked back to the exact moment in the audio.',
    detail: ['Key decisions', 'Action items', 'Topic clusters'],
  },
  {
    number: '04',
    icon: Share2,
    color: 'from-rose-500 to-pink-600',
    title: 'Share & Integrate',
    desc: 'Push summaries to Slack, Notion, or Confluence. Export to Word or PDF. Use the REST API to connect with any tool in your workflow.',
    detail: ['10+ integrations', 'REST API & webhooks', 'Export to PDF / DOCX'],
  },
]

export default function HowItWorks() {
  return (
    <section id="use-cases" className="py-24 px-6 bg-gradient-to-b from-[#0a0a14] via-[#0d0d20] to-[#0a0a14]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-tag mb-5 inline-flex">
            <Sparkles size={13} className="text-indigo-400" />
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight">
            From audio to insights<br />
            <span className="gradient-text">in four steps</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            No configuration needed. SecondBrain starts delivering value from the very first file you upload.
          </p>
        </div>

        <div className="space-y-4">
          {steps.map(({ number, icon: Icon, color, title, desc, detail }, i) => (
            <div key={title}>
              <div className="group glass-card p-6 md:p-8 hover:border-indigo-500/30 transition-all duration-300">
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  {/* Step number + icon */}
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-5xl font-black text-white/[0.08] font-mono leading-none">{number}</span>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg shrink-0`}>
                      <Icon size={26} className="text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-200 transition-colors">{title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed mb-4">{desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {detail.map(d => (
                        <span key={d} className="text-xs bg-white/5 border border-white/10 text-white/60 px-3 py-1.5 rounded-full font-medium">
                          ✦ {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {i < steps.length - 1 && (
                <div className="flex justify-center py-2">
                  <ArrowDown size={16} className="text-indigo-500/40" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
