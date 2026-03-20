import { ArrowRight, Brain, Sparkles, Zap } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-24 px-6 bg-[#0d0d20]">
      <div className="max-w-5xl mx-auto">
        <div className="relative glass-card rounded-3xl p-12 md:p-16 text-center overflow-hidden border border-indigo-500/20">
          {/* Background decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-48 bg-purple-600/[0.08] rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-96 h-48 bg-emerald-600/5 rounded-full blur-3xl pointer-events-none" />

          {/* Grid overlay */}
          <div className="absolute inset-0 grid-pattern opacity-30 rounded-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-indigo-900/50 animate-pulse-glow">
                  <Brain size={36} className="text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-emerald-400 border-2 border-[#0d0d20] flex items-center justify-center">
                  <Sparkles size={12} className="text-white" />
                </div>
              </div>
            </div>

            <h2 className="text-4xl md:text-6xl font-black text-white mb-5 leading-tight">
              Give your team a<br />
              <span className="gradient-text">Second Brain</span>
            </h2>

            <p className="text-white/[0.55] text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Stop losing valuable insights to forgotten notes and missed recordings.
              SecondBrain captures, transcribes, and summarises everything —
              so your team's knowledge grows with every conversation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <button className="btn-primary !text-base !px-10 !py-4">
                <Zap size={18} />
                Start Free — 14 Days
                <ArrowRight size={18} />
              </button>
              <button className="btn-secondary !text-base !px-10 !py-4">
                Book a Demo
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-white/[0.35]">
              <span>No credit card required</span>
              <span className="w-1 h-1 rounded-full bg-white/20 hidden sm:block" />
              <span>Set up in under 5 minutes</span>
              <span className="w-1 h-1 rounded-full bg-white/20 hidden sm:block" />
              <span>On-premise available</span>
              <span className="w-1 h-1 rounded-full bg-white/20 hidden sm:block" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
