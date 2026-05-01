import { Globe, LineChart, Search, Zap, MessageCircle } from 'lucide-react'

const services = [
  {
    icon: <Globe size={26} />,
    title: 'Lead Generation Website Optimisation',
    desc: 'We transform your existing website into a high-converting lead generation engine — built to capture buyer, seller, landlord, and tenant enquiries around the clock.',
    outcomes: ['More valuation requests', 'Higher enquiry rate', 'Improved trust signals'],
  },
  {
    icon: <LineChart size={26} />,
    title: 'Google Ads Management',
    desc: 'Estate agent-specific Google Ads campaigns that target motivated buyers, sellers, and landlords actively searching for your services right now.',
    outcomes: ['Lower cost per lead', 'Higher quality clicks', 'Trackable ROI'],
  },
  {
    icon: <Search size={26} />,
    title: 'SEO for Estate Agents',
    desc: 'Rank higher on Google for local property searches. We optimise your site so buyers and vendors find you — not your competitors.',
    outcomes: ['Top local rankings', 'More organic enquiries', 'Long-term growth'],
  },
  {
    icon: <Zap size={26} />,
    title: 'Landing Page Conversion Systems',
    desc: 'Purpose-built landing pages for specific campaigns — valuations, new instructions, let-only services — designed to convert visitors into leads.',
    outcomes: ['Higher conversion rates', 'Campaign-specific pages', 'A/B tested layouts'],
  },
  {
    icon: <MessageCircle size={26} />,
    title: 'WhatsApp + CRM Lead Setup',
    desc: 'Integrate WhatsApp Business and a simple CRM system so every enquiry is captured, tracked, and followed up — nothing slips through the cracks.',
    outcomes: ['Instant lead capture', 'Auto follow-up', 'Full enquiry tracking'],
  },
]

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-28" style={{background:'#0A0F1E'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest" style={{color:'#C9A84C'}}>What We Do</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Services Built to <span style={{color:'#C9A84C'}}>Generate Leads</span>
          </h2>
          <p className="max-w-2xl mx-auto" style={{color:'#94A3B8'}}>
            Every service we offer is focused on one outcome — more qualified enquiries for your estate agency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="card-hover gold-border-glow rounded-2xl p-6 border flex flex-col"
              style={{background:'#111827', borderColor:'#1E2D45'}}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{background:'rgba(201,168,76,0.1)', color:'#C9A84C'}}>
                {s.icon}
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-3">{s.title}</h3>
              <p className="text-sm leading-relaxed mb-5 flex-1" style={{color:'#94A3B8'}}>{s.desc}</p>
              <ul className="space-y-2 pt-4 border-t" style={{borderColor:'#1E2D45'}}>
                {s.outcomes.map((o, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs font-medium" style={{color:'#10B981'}}>
                    <span>✓</span> {o}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services