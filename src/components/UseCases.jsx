import { useState } from 'react'
import { Briefcase, GraduationCap, Heart, Building2, Newspaper, ShieldCheck, Sparkles } from 'lucide-react'

const cases = [
  {
    icon: Briefcase,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10 border-indigo-500/20',
    active: 'bg-indigo-500/20 border-indigo-500/40',
    label: 'Business',
    title: 'Corporate Meetings & Negotiations',
    desc: 'Never lose track of what was agreed. SecondBrain automatically generates meeting minutes, tracks action items, and creates searchable records of every business conversation.',
    points: [
      'Automatic meeting minutes',
      'Action item tracking with owners',
      'Negotiation transcript archive',
      'CRM-ready call summaries',
    ],
    quote: '"We cut post-meeting admin by 80%. Our team spends time on execution, not documentation."',
    author: 'VP Operations, SaaS company',
  },
  {
    icon: GraduationCap,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10 border-purple-500/20',
    active: 'bg-purple-500/20 border-purple-500/40',
    label: 'Education',
    title: 'Lectures, Webinars & e-Learning',
    desc: 'Turn every lecture into a fully indexed knowledge base. Students get transcripts with timecodes; educators get engagement insights and automated subtitles.',
    points: [
      'Lecture transcription & subtitles',
      'Student-accessible searchable notes',
      'Webinar summaries for replay',
      'Course material generation',
    ],
    quote: '"Students now review lectures 3× more — they can search for exactly what they need."',
    author: 'Department Head, University',
  },
  {
    icon: Newspaper,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    active: 'bg-amber-500/20 border-amber-500/40',
    label: 'Media',
    title: 'Interviews & Press Conferences',
    desc: 'Transform hours of interview recordings into polished transcripts and article drafts within minutes. Journalists focus on the story, not the typing.',
    points: [
      'Multi-speaker interview transcription',
      'Press conference archives',
      'Podcast transcripts & show notes',
      'Quote extraction for articles',
    ],
    quote: '"What used to take 3 hours now takes 10 minutes. SecondBrain is essential for our newsroom."',
    author: 'Editor-in-Chief, Digital Media',
  },
  {
    icon: Heart,
    color: 'text-rose-400',
    bg: 'bg-rose-500/10 border-rose-500/20',
    active: 'bg-rose-500/20 border-rose-500/40',
    label: 'Healthcare',
    title: 'Medical Documentation',
    desc: 'Specialised medical vocabulary recognition ensures accurate clinical notes. HIPAA-compatible on-premise deployment keeps patient data fully secure.',
    points: [
      'Clinical terminology recognition',
      'HIPAA-compliant on-premise',
      'Doctor-patient consultation notes',
      'Referral letter drafting',
    ],
    quote: '"Clinicians save 90 minutes a day on documentation. That time goes back to patients."',
    author: 'CIO, Regional Health Network',
  },
  {
    icon: Building2,
    color: 'text-sky-400',
    bg: 'bg-sky-500/10 border-sky-500/20',
    active: 'bg-sky-500/20 border-sky-500/40',
    label: 'Government',
    title: 'Public Sector & Compliance',
    desc: 'Certified secure, self-hosted solution for government agencies requiring compliant transcription of hearings, proceedings, and internal deliberations.',
    points: [
      'Air-gapped installation option',
      'Official protocol generation',
      'Parliamentary proceedings',
      'Full audit trail & access logs',
    ],
    quote: '"The only solution that met our security requirements while delivering real usability."',
    author: 'Head of IT, Municipal Authority',
  },
  {
    icon: ShieldCheck,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    active: 'bg-emerald-500/20 border-emerald-500/40',
    label: 'Legal',
    title: 'Legal Proceedings & Depositions',
    desc: 'Accurate verbatim transcription for depositions, court proceedings, and client consultations — with speaker identification and legal terminology recognition.',
    points: [
      'Verbatim transcription mode',
      'Speaker diarisation',
      'Legal terminology library',
      'Secure case file integration',
    ],
    quote: '"Deposition prep time dropped by 60%. Accuracy is on par with certified transcriptionists."',
    author: 'Senior Partner, Law Firm',
  },
]

export default function UseCases() {
  const [active, setActive] = useState(0)
  const c = cases[active]

  return (
    <section id="pricing" className="py-24 px-6 bg-[#0a0a14]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-tag mb-5 inline-flex">
            <Sparkles size={13} className="text-indigo-400" />
            Use Cases
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight">
            Built for every industry that<br />
            <span className="gradient-text">runs on conversation</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            From boardrooms to operating theatres — SecondBrain adapts to your domain with specialised vocabulary and compliance options.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {cases.map(({ label, icon: Icon, color, bg, active: activeCls }, i) => (
            <button
              key={label}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all duration-200 ${
                active === i
                  ? `${activeCls} ${color}`
                  : `${bg} ${color} opacity-60 hover:opacity-100`
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>

        {/* Card */}
        <div key={active} className="grid grid-cols-1 lg:grid-cols-2 gap-8 glass-card p-8 rounded-3xl border border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-2xl ${c.bg} border flex items-center justify-center`}>
                <c.icon size={24} className={c.color} />
              </div>
              <span className={`text-xs font-bold uppercase tracking-widest ${c.color}`}>{c.label}</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">{c.title}</h3>
            <p className="text-white/[0.55] text-sm leading-relaxed mb-6">{c.desc}</p>

            <ul className="space-y-2.5">
              {c.points.map(p => (
                <li key={p} className="flex items-center gap-3 text-sm text-white/[0.75]">
                  <div className={`w-1.5 h-1.5 rounded-full ${c.color.replace('text-', 'bg-')}`} />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6">
            {/* Mock UI preview */}
            <div className="glass-card rounded-xl p-5 flex-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-1">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
                </div>
                <span className="text-white/30 text-xs font-mono ml-1">secondbrain.app</span>
              </div>
              <div className="space-y-2">
                {c.points.map((p, i) => (
                  <div key={i} className="flex items-center gap-2 bg-white/4 rounded-lg px-3 py-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${c.color.replace('text-', 'bg-')} shrink-0`} />
                    <span className="text-white/60 text-xs">{p}</span>
                    <div className="ml-auto">
                      <div className={`text-xs font-semibold ${c.color} bg-white/5 px-2 py-0.5 rounded`}>✓</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote */}
            <div className="bg-white/4 rounded-2xl p-5 border border-white/[0.08]">
              <p className="text-white/70 text-sm italic leading-relaxed mb-3">"{c.quote.replace(/"/g, '')}"</p>
              <p className="text-white/40 text-xs font-medium">— {c.author}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
