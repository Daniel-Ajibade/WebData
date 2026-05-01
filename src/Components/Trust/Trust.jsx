import { Award, Users, MapPin, Clock } from 'lucide-react'

const trustPoints = [
  { icon: <Award size={22} />, title: 'Estate Agent Specialists', desc: 'We work exclusively with property businesses. We understand how estate agencies generate revenue and what motivates buyers, sellers, landlords, and tenants to enquire.' },
  { icon: <Users size={22} />, title: 'Results-First Approach', desc: 'Every decision we make is tied to one metric — how many more qualified leads is your agency generating? Not vanity metrics, not impressions. Enquiries.' },
  { icon: <MapPin size={22} />, title: 'UK-Based & Focused', desc: 'We understand the UK property market, UK search behaviour, and what local estate agents need to compete online — from London to Manchester and beyond.' },
  { icon: <Clock size={22} />, title: 'Fast Turnaround', desc: 'Your free audit is delivered within 48 hours. Implementation begins within days, not weeks. We move at the speed your business needs.' },
]

const industries = [
  'Independent Estate Agents',
  'Letting Agencies',
  'Property Management Companies',
  'New Homes Developers',
  'Commercial Property Agents',
  'Online Estate Agents',
]

const Trust = () => {
  return (
    <section id="trust" className="py-20 lg:py-28" style={{background:'#0A0F1E'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest" style={{color:'#C9A84C'}}>Why PrimEdge</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Built for <span style={{color:'#C9A84C'}}>Estate Agents</span>. Not Everyone.
          </h2>
          <p className="max-w-2xl mx-auto" style={{color:'#94A3B8'}}>
            We're not a general web agency that does everything for everyone. We're a lead generation specialist for the property industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {trustPoints.map((t, i) => (
            <div key={i} className="flex gap-5 p-6 rounded-2xl border" style={{background:'#111827', borderColor:'#1E2D45'}}>
              <div className="w-12 h-12 rounded-xl shrink-0 flex items-center justify-center" style={{background:'rgba(201,168,76,0.1)', color:'#C9A84C'}}>
                {t.icon}
              </div>
              <div>
                <h3 className="font-heading font-bold text-white text-base mb-2">{t.title}</h3>
                <p className="text-sm leading-relaxed" style={{color:'#94A3B8'}}>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Industries Served */}
        <div className="rounded-2xl p-8 border text-center" style={{background:'#111827', borderColor:'#1E2D45'}}>
          <h3 className="font-heading text-xl font-bold text-white mb-6">Property Businesses We Work With</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {industries.map((ind, i) => (
              <span key={i} className="px-4 py-2 rounded-full text-sm" style={{background:'rgba(201,168,76,0.08)', color:'#C9A84C', border:'1px solid rgba(201,168,76,0.2)'}}>
                {ind}
              </span>
            ))}
          </div>

          {/* Logo placeholder */}
          <div className="mt-8 pt-6 border-t" style={{borderColor:'#1E2D45'}}>
            <p className="text-xs mb-4" style={{color:'#64748B'}}>As featured in / trusted by</p>
            <img
              src="/images/trust-logos.png"
              alt="Logos of property industry associations and trusted partners — e.g. NAEA Propertymark, The Property Ombudsman, ARLA"
              className="max-w-lg mx-auto w-full h-auto opacity-40 object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Trust