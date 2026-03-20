import { Cpu, Languages, Clock3, FileSearch, Lock, Layers, ArrowRight } from 'lucide-react'

const features = [
  {
    icon: Cpu,
    gradient: 'from-indigo-500 to-purple-600',
    title: 'Neural Network Engine',
    desc: 'Powered by state-of-the-art transformer models trained on millions of hours of speech. Presented at NAACL 2025.',
    tag: 'Core AI',
  },
  {
    icon: Languages,
    gradient: 'from-purple-500 to-pink-600',
    title: 'Multi-language Support',
    desc: 'Transcribe in 40+ languages with automatic language detection. Specialised models for professional terminology.',
    tag: 'Localisation',
  },
  {
    icon: Clock3,
    gradient: 'from-amber-500 to-orange-600',
    title: 'Timecode Navigation',
    desc: 'Every sentence linked to its exact timestamp. Click any line to jump directly to that moment in the audio.',
    tag: 'Navigation',
  },
  {
    icon: FileSearch,
    gradient: 'from-emerald-500 to-teal-600',
    title: 'Smart Search & Recall',
    desc: 'Full-text semantic search across all your transcripts. Find any quote, topic, or decision in milliseconds.',
    tag: 'Knowledge',
  },
  {
    icon: Lock,
    gradient: 'from-rose-500 to-red-600',
    title: 'Enterprise Security',
    desc: 'On-premise deployment, end-to-end encryption, SSO/LDAP integration, and full audit logs. SOC 2 ready.',
    tag: 'Security',
  },
  {
    icon: Layers,
    gradient: 'from-sky-500 to-blue-600',
    title: 'API & Integrations',
    desc: 'REST API, webhooks, and native integrations with Slack, Notion, Confluence, Jira and your custom stack.',
    tag: 'Integration',
  },
]

export default function Features() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-[#0a0a14]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-tag mb-5 inline-flex">
            <Cpu size={13} className="text-indigo-400" />
            Everything You Need
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight">
            Enterprise-grade features,<br />
            <span className="gradient-text">zero complexity</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            SecondBrain ships with everything your team needs out of the box — and integrates with what you already use.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, gradient, title, desc, tag }) => (
            <div
              key={title}
              className="group feature-card cursor-default relative overflow-hidden"
            >
              {/* Hover glow */}
              <div className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`} />

              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <span className="text-xs font-semibold text-white/30 bg-white/5 px-2.5 py-1 rounded-full">
                    {tag}
                  </span>
                </div>
                <h3 className="text-white font-bold text-lg mb-2 group-hover:text-indigo-200 transition-colors">{title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
                <div className="mt-4 flex items-center gap-1 text-indigo-400/60 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn more <ArrowRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
