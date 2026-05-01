import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 3, suffix: 'x', label: 'Average Increase in Monthly Leads' },
  { value: 68, suffix: '%', label: 'Average Improvement in Page Speed Score' },
  { value: 2, suffix: 'x', label: 'Improvement in Google Ads Conversion Rate' },
  { value: 48, suffix: 'hrs', label: 'Free Audit Delivered Within' },
]

const caseStudies = [
  {
    type: 'Page Speed',
    before: '38/100',
    after: '91/100',
    improvement: '+53 points',
    detail: 'Site speed optimisation resulting in lower bounce rate and improved Google ranking.',
    img: '/images/case-speed.jpg',
    imgAlt: 'Screenshot showing Google PageSpeed score improvement from 38 to 91 for an estate agent website',
  },
  {
    type: 'Lead Form Conversion',
    before: '1.2%',
    after: '4.8%',
    improvement: '+300% uplift',
    detail: 'Simplified 3-field form with free valuation incentive replacing a 12-field generic form.',
    img: '/images/case-form.jpg',
    imgAlt: 'Analytics showing lead form conversion rate improvement from 1.2% to 4.8%',
  },
  {
    type: 'Google Ads Cost Per Lead',
    before: '£42 per lead',
    after: '£14 per lead',
    improvement: '66% reduction',
    detail: 'Restructured ad groups, negative keywords, and dedicated landing pages for each service.',
    img: '/images/case-ads.jpg',
    imgAlt: 'Google Ads dashboard showing cost per lead reduction from £42 to £14 for estate agent campaign',
  },
]

const CountUp = ({ target, suffix }) => {
  const [count, setCount] = useState(0)
  const ref = useRef()
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let start = 0
        const duration = 1500
        const step = target / (duration / 16)
        const timer = setInterval(() => {
          start += step
          if (start >= target) { setCount(target); clearInterval(timer) }
          else setCount(Math.floor(start))
        }, 16)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref}>{count}{suffix}</span>
}

const Results = () => {
  return (
    <section id="results" className="py-20 lg:py-28" style={{background:'#0D1526'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest" style={{color:'#C9A84C'}}>Proof</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Real <span style={{color:'#C9A84C'}}>Results</span>
          </h2>
          <p className="max-w-2xl mx-auto" style={{color:'#94A3B8'}}>
            Every optimisation we implement is measurable. Here's what the numbers look like.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {stats.map((s, i) => (
            <div key={i} className="text-center p-6 rounded-2xl border" style={{background:'#111827', borderColor:'#1E2D45'}}>
              <div className="font-heading text-4xl lg:text-5xl font-bold mb-2" style={{color:'#C9A84C'}}>
                <CountUp target={s.value} suffix={s.suffix} />
              </div>
              <p className="text-xs leading-relaxed" style={{color:'#94A3B8'}}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Case Studies */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map((c, i) => (
            <div key={i} className="rounded-2xl overflow-hidden border card-hover" style={{background:'#111827', borderColor:'#1E2D45'}}>
              <img
                src={c.img}
                alt={c.imgAlt}
                className="w-full h-40 object-cover"
              />
              <div className="p-5">
                <span className="text-xs font-semibold uppercase tracking-wider" style={{color:'#C9A84C'}}>{c.type}</span>
                <div className="flex items-center gap-3 my-3">
                  <span className="text-sm px-3 py-1 rounded" style={{background:'rgba(239,68,68,0.1)', color:'#EF4444'}}>{c.before}</span>
                  <span style={{color:'#94A3B8'}}>→</span>
                  <span className="text-sm px-3 py-1 rounded" style={{background:'rgba(16,185,129,0.1)', color:'#10B981'}}>{c.after}</span>
                  <span className="text-xs font-bold ml-auto" style={{color:'#C9A84C'}}>{c.improvement}</span>
                </div>
                <p className="text-sm" style={{color:'#94A3B8'}}>{c.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Results