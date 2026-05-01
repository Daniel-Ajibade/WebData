const comparisons = [
  {
    label: 'Landing Page',
    before: {
      title: 'Generic Homepage',
      points: ['No clear headline', 'Stock photo carousel', 'Buried contact form', 'No mobile optimisation', 'No clear CTA'],
      img: '/images/before-landing.jpg',
      imgAlt: 'Example of a poor, unoptimised estate agent website landing page before redesign',
    },
    after: {
      title: 'Lead-Optimised Page',
      points: ['Bold value-driven headline', 'Trust signals above fold', 'Prominent CTA buttons', 'Mobile-first layout', 'Instant WhatsApp access'],
      img: '/images/after-landing.jpg',
      imgAlt: 'Example of an optimised high-converting estate agent landing page after redesign',
    },
  },
  {
    label: 'Lead Form',
    before: {
      title: 'Weak Contact Form',
      points: ['10+ confusing fields', 'No incentive to submit', 'No trust indicators', 'No follow-up message', 'Generic submit button'],
      img: '/images/before-form.jpg',
      imgAlt: 'Example of a weak estate agent contact form before optimisation',
    },
    after: {
      title: 'High-Converting Form',
      points: ['3-field focused form', 'Free valuation incentive', 'Reassurance micro-copy', 'Instant confirmation', '"Get My Free Valuation" CTA'],
      img: '/images/after-form.jpg',
      imgAlt: 'Example of an optimised high-converting lead capture form for estate agents',
    },
  },
]

const BeforeAfter = () => {
  return (
    <section id="before-after" className="py-20 lg:py-28" style={{background:'#0D1526'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest" style={{color:'#C9A84C'}}>Transformation</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Before vs <span style={{color:'#C9A84C'}}>After</span>
          </h2>
          <p className="max-w-2xl mx-auto" style={{color:'#94A3B8'}}>
            See the difference a conversion-focused approach makes to real estate agency websites.
          </p>
        </div>

        <div className="space-y-16">
          {comparisons.map((comp, i) => (
            <div key={i}>
              <div className="text-center mb-8">
                <span className="px-4 py-1 rounded-full text-sm font-semibold" style={{background:'rgba(201,168,76,0.1)', color:'#C9A84C', border:'1px solid rgba(201,168,76,0.3)'}}>
                  {comp.label}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Before */}
                <div className="rounded-2xl overflow-hidden border" style={{borderColor:'rgba(239,68,68,0.3)'}}>
                  <div className="px-5 py-3 flex items-center gap-2" style={{background:'rgba(239,68,68,0.1)'}}>
                    <span className="w-3 h-3 rounded-full inline-block" style={{background:'#EF4444'}}></span>
                    <span className="text-sm font-semibold" style={{color:'#EF4444'}}>Before — {comp.before.title}</span>
                  </div>
                  <img
                    src={comp.before.img}
                    alt={comp.before.imgAlt}
                    className="w-full h-48 object-cover object-top"
                  />
                  <div className="p-5" style={{background:'#111827'}}>
                    <ul className="space-y-2">
                      {comp.before.points.map((pt, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm" style={{color:'#94A3B8'}}>
                          <span style={{color:'#EF4444'}}>✕</span> {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* After */}
                <div className="rounded-2xl overflow-hidden border" style={{borderColor:'rgba(16,185,129,0.3)'}}>
                  <div className="px-5 py-3 flex items-center gap-2" style={{background:'rgba(16,185,129,0.1)'}}>
                    <span className="w-3 h-3 rounded-full inline-block" style={{background:'#10B981'}}></span>
                    <span className="text-sm font-semibold" style={{color:'#10B981'}}>After — {comp.after.title}</span>
                  </div>
                  <img
                    src={comp.after.img}
                    alt={comp.after.imgAlt}
                    className="w-full h-48 object-cover object-top"
                  />
                  <div className="p-5" style={{background:'#111827'}}>
                    <ul className="space-y-2">
                      {comp.after.points.map((pt, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm" style={{color:'#F1F5F9'}}>
                          <span style={{color:'#10B981'}}>✓</span> {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BeforeAfter