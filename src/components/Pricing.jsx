import { Check, Zap, Building2, Server, Sparkles } from 'lucide-react'

const plans = [
  {
    icon: Zap,
    name: 'Starter',
    tag: null,
    price: { monthly: 29, annual: 23 },
    desc: 'Perfect for freelancers and small teams getting started with AI transcription.',
    features: [
      '10 hours transcription/month',
      '5 languages',
      'AI summaries & key points',
      'Timecode navigation',
      'Export to TXT / PDF',
      'Email support',
    ],
    cta: 'Start Free Trial',
    gradient: 'from-indigo-600/20 to-purple-600/20',
    border: 'border-white/10',
    ctaStyle: 'btn-secondary',
  },
  {
    icon: Building2,
    name: 'Professional',
    tag: 'Most Popular',
    price: { monthly: 79, annual: 63 },
    desc: 'For growing teams that need advanced AI features and integrations.',
    features: [
      '50 hours transcription/month',
      '40+ languages',
      'Advanced AI summaries',
      'Speaker diarisation',
      'Slack, Notion, Confluence',
      'REST API access',
      'Priority support',
    ],
    cta: 'Start Free Trial',
    gradient: 'from-indigo-600/30 to-purple-600/30',
    border: 'border-indigo-500/40',
    ctaStyle: 'btn-primary',
  },
  {
    icon: Server,
    name: 'Enterprise',
    tag: null,
    price: null,
    desc: 'On-premise deployment with full customisation, SLAs, and dedicated support.',
    features: [
      'Unlimited transcription',
      'On-premise / air-gapped',
      'Custom vocabulary training',
      'SSO / LDAP integration',
      'Full audit logs',
      'SLA guarantee',
      'Dedicated success manager',
    ],
    cta: 'Contact Sales',
    gradient: 'from-emerald-600/20 to-teal-600/20',
    border: 'border-white/10',
    ctaStyle: 'btn-secondary',
  },
]

export default function Pricing() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#0a0a14] to-[#0d0d20]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="section-tag mb-5 inline-flex">
            <Sparkles size={13} className="text-indigo-400" />
            Simple Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight">
            Start free, scale<br />
            <span className="gradient-text">as you grow</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            14-day free trial on all plans. No credit card required. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map(({ icon: Icon, name, tag, price, desc, features, cta, gradient, border, ctaStyle }) => (
            <div
              key={name}
              className={`relative glass-card rounded-2xl p-7 border ${border} bg-gradient-to-b ${gradient} flex flex-col gap-6 ${
                tag ? 'ring-1 ring-indigo-500/40 shadow-2xl shadow-indigo-900/30' : ''
              }`}
            >
              {tag && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                    {tag}
                  </span>
                </div>
              )}

              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.08] flex items-center justify-center">
                    <Icon size={18} className="text-indigo-300" />
                  </div>
                  <span className="text-white font-bold text-lg">{name}</span>
                </div>
                <p className="text-white/[0.45] text-sm leading-relaxed">{desc}</p>
              </div>

              <div>
                {price ? (
                  <div className="flex items-end gap-1">
                    <span className="text-5xl font-black text-white">${price.monthly}</span>
                    <span className="text-white/40 text-sm mb-1.5">/month</span>
                  </div>
                ) : (
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-black text-white">Custom</span>
                  </div>
                )}
                {price && (
                  <p className="text-emerald-400 text-xs mt-1 font-medium">
                    Save 20% with annual billing (${price.annual}/mo)
                  </p>
                )}
              </div>

              <ul className="space-y-2.5 flex-1">
                {features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                    <Check size={14} className="text-emerald-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <button className={`${ctaStyle} justify-center !text-sm w-full`}>
                {cta}
              </button>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="text-center text-white/30 text-sm mt-10">
          All plans include a 14-day free trial · Transparent pricing · No hidden fees
        </p>
      </div>
    </section>
  )
}
