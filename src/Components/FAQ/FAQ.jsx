import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  { q: 'We already have a website — do we need a new one?', a: 'Not necessarily. In most cases, we optimise and improve your existing website rather than rebuilding it from scratch. Our audit will identify exactly what\'s costing you leads and what can be fixed without a full rebuild.' },
  { q: 'Do we actually need Google Ads?', a: 'It depends on your goals and budget. Google Ads provides immediate visibility and leads, while SEO builds long-term organic traffic. We\'ll recommend the right approach after your free audit — we\'ll never push you towards something that doesn\'t make sense for your agency.' },
  { q: 'How quickly can we expect results?', a: 'Google Ads can generate leads within days of launch. Website optimisations typically show measurable improvement in conversion rate within 2–4 weeks. SEO is a longer-term strategy — typically 3–6 months for significant ranking improvements. We\'ll set clear expectations from day one.' },
  { q: 'Do you work with small independent agencies?', a: 'Absolutely. Many of our clients are independent or small agencies competing against large national brands. In fact, we often find smaller agencies have the most to gain from proper lead generation systems — because the improvement from a poor baseline is dramatic.' },
  { q: 'What makes you different from a regular web design agency?', a: 'We don\'t sell websites — we sell enquiries. Everything we build is designed around one goal: generating more leads for your agency. Most web designers focus on how a site looks. We focus on how it performs.' },
  { q: 'How much does it cost?', a: 'Our Starter Lead Package begins from £497. We have three packages to suit different budgets and growth goals. Your free audit is completely free — there\'s no obligation, and no hard sell.' },
  { q: 'Is my area already taken by another agency?', a: 'We don\'t operate an exclusivity model as standard, but we\'re happy to discuss your situation. If you\'d like to ask about local exclusivity arrangements, mention it during your free audit consultation.' },
]

const FAQ = () => {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="py-20 lg:py-28" style={{background:'#0D1526'}}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <span className="text-sm font-semibold uppercase tracking-widest" style={{color:'#C9A84C'}}>FAQs</span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-4">
            Common <span style={{color:'#C9A84C'}}>Questions</span>
          </h2>
          <p className="max-w-xl mx-auto" style={{color:'#94A3B8'}}>
            Honest answers to the questions estate agents ask us most.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border overflow-hidden"
              style={{background:'#111827', borderColor: open === i ? 'rgba(201,168,76,0.4)' : '#1E2D45'}}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-semibold text-sm sm:text-base text-white">{faq.q}</span>
                <span className="shrink-0" style={{color:'#C9A84C'}}>
                  {open === i ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-sm leading-relaxed" style={{color:'#94A3B8'}}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ