import { Brain, Github, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

const links = {
  Product: ['Features', 'How It Works', 'Pricing', 'API Docs', 'Changelog'],
  Solutions: ['Business', 'Education', 'Healthcare', 'Government', 'Legal', 'Media'],
  Company: ['About Us', 'Blog', 'Careers', 'Press Kit', 'Research (NAACL 2025)'],
  Support: ['Documentation', 'Status Page', 'Community', 'Contact Support'],
}

export default function Footer() {
  return (
    <footer className="bg-[#0a0a14] border-t border-white/[0.08] pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Brain size={20} className="text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Second<span className="gradient-text">Brain</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              AI-powered speech-to-text and intelligent summarisation for modern teams. Capture every word. Extract every insight.
            </p>

            {/* Contact */}
            <div className="space-y-2 text-sm text-white/[0.35]">
              <div className="flex items-center gap-2">
                <Mail size={13} />
                <span>hello@secondbrain.ai</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={13} />
                <span>+1 (800) 555-0198</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={13} />
                <span>San Francisco, CA</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200"
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-white/40 hover:text-white/80 text-sm transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/[0.08] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © 2026 SecondBrain AI. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/30">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cookie Settings</a>
          </div>
          <div className="flex items-center gap-2 text-white/[0.25] text-xs">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  )
}
