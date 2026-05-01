import { AlertTriangle, Smartphone, TrendingDown, Clock, Search, MousePointerClick, ShieldOff, BarChart2 } from 'lucide-react'

const problems = [
  { icon: <AlertTriangle size={22} />, title: 'Outdated Website Design', desc: 'Your website looks old and unprofessional, instantly killing trust with potential vendors and landlords.' },
  { icon: <Smartphone size={22} />, title: 'Poor Mobile Experience', desc: 'Over 70% of property searches happen on mobile. A broken mobile site is costing you leads every single day.' },
  { icon: <MousePointerClick size={22} />, title: 'Weak Lead Forms', desc: 'Generic contact forms with zero urgency or incentive. Visitors leave without enquiring.' },
  { icon: <Search size={22} />, title: 'Low Google Ranking', desc: 'Your competitors appear first on Google. If they can\'t find you, they\'ll never call you.' },
  { icon: <TrendingDown size={22} />, title: 'Poor Google Ads ROI', desc: 'Spending on ads with no conversion strategy is burning budget with nothing to show for it.' },
  { icon: <Clock size={22} />, title: 'Slow Loading Website', desc: 'A site that takes more than 3 seconds to load loses over 50% of its visitors before they even see you.' },
  { icon: <ShieldOff size={22} />, title: 'No Trust-Building Elements', desc: 'No reviews, no testimonials, no accreditations. Visitors have no reason to choose you over a competitor.' },
  { icon: <BarChart2 size={22} />, title: 'No Conversion Strategy', desc: 'Traffic without a clear funnel means your website is just a brochure, not a lead generation tool.' },
]

const ProblemSection = () => {
  return (
    <section id="problems" className="py-20 lg:py-28" style={{background:'#0D1526'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest" style={{color:'#C9A84C'}}>The Problem</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Why Most Estate Agent Websites{' '}
            <span style={{color:'#C9A84C'}}>Lose Leads</span>
          </h2>
          <p className="max-w-2xl mx-auto text-base lg:text-lg" style={{color:'#94A3B8'}}>
            Most estate agency websites were built to look good — not to generate leads. Here's what's silently killing your enquiries.
          </p>
        </div>

        {/* Problem Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {problems.map((p, i) => (
            <div
              key={i}
              className="card-hover rounded-xl p-6 border group"
              style={{background:'#111827', borderColor:'#1E2D45'}}
            >
              <div className="w-11 h-11 rounded-lg flex items-center justify-center mb-4" style={{background:'rgba(201,168,76,0.1)', color:'#C9A84C'}}>
                {p.icon}
              </div>
              <h3 className="font-heading font-semibold text-white text-base mb-2">{p.title}</h3>
              <p className="text-sm leading-relaxed" style={{color:'#94A3B8'}}>{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom callout */}
        <div className="mt-12 text-center p-6 rounded-xl border" style={{background:'rgba(201,168,76,0.05)', borderColor:'rgba(201,168,76,0.2)'}}>
          <p className="text-base font-semibold" style={{color:'#F1F5F9'}}>
            Sound familiar? You're not alone — and every one of these problems is{' '}
            <span style={{color:'#C9A84C'}}>completely fixable.</span>
          </p>
        </div>
      </div>
    </section>
  )
}

export default ProblemSection