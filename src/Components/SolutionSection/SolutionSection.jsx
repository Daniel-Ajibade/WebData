import { CheckCircle2 } from 'lucide-react'

const solutions = [
  { problem: 'Losing vendor leads', fix: 'High-converting valuation request pages built to capture motivated sellers' },
  { problem: 'No buyer enquiries', fix: 'Property listing pages optimised with strong CTAs and instant contact options' },
  { problem: 'Landlords going elsewhere', fix: 'Dedicated landlord landing pages that speak directly to their pain points' },
  { problem: 'Low viewing bookings', fix: 'Frictionless booking forms with follow-up automation to confirm viewings' },
  { problem: 'Wasted ad spend', fix: 'Google Ads campaigns built specifically for estate agents — not generic templates' },
  { problem: 'Invisible on Google', fix: 'Local SEO strategy that puts your agency at the top of local property searches' },
]

const SolutionSection = () => {
  return (
    <section id="solution" className="py-20 lg:py-28" style={{background:'#0A0F1E'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Image */}
          <div className="relative order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden border" style={{borderColor:'#1E2D45'}}>
              <img
                src="/images/solution-dashboard.jpg"
                alt="Lead generation dashboard showing increased property enquiries and conversion metrics"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-4 sm:right-4 rounded-xl px-5 py-4 shadow-2xl border" style={{background:'#111827', borderColor:'rgba(201,168,76,0.3)'}}>
              <div className="font-heading text-3xl font-bold" style={{color:'#C9A84C'}}>3x</div>
              <div className="text-xs mt-1" style={{color:'#94A3B8'}}>Average increase in monthly enquiries</div>
            </div>
          </div>

          {/* Right — Content */}
          <div className="order-1 lg:order-2">
            <span className="text-sm font-semibold uppercase tracking-widest" style={{color:'#C9A84C'}}>The Solution</span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-6">
              How We Fix It &{' '}
              <span style={{color:'#C9A84C'}}>Fill Your Pipeline</span>
            </h2>
            <p className="text-base lg:text-lg mb-8 leading-relaxed" style={{color:'#94A3B8'}}>
              We don't just redesign websites. We build complete lead generation systems that turn your online presence into a consistent source of qualified property enquiries.
            </p>

            <div className="space-y-4">
              {solutions.map((s, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl border" style={{background:'rgba(17,24,39,0.6)', borderColor:'#1E2D45'}}>
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0" style={{color:'#10B981'}} />
                  <div>
                    <span className="text-sm line-through mr-2" style={{color:'#64748B'}}>{s.problem}</span>
                    <p className="text-sm mt-1 font-medium text-white">{s.fix}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SolutionSection