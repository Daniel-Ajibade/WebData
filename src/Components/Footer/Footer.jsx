import { MessageCircle, Mail } from 'lucide-react'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="py-12 border-t" style={{background:'#0A0F1E', borderColor:'#1E2D45'}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 gold-gradient rounded-sm flex items-center justify-center">
                <span className="text-navy font-heading font-bold text-sm" style={{color:'#0A0F1E'}}>PE</span>
              </div>
              <span className="font-heading font-bold text-lg text-white">PrimEdge <span style={{color:'#C9A84C'}}>Digitals</span></span>
            </div>
            <p className="text-sm leading-relaxed" style={{color:'#94A3B8'}}>
              Helping UK estate agents generate more buyer, seller, landlord, and tenant leads through high-converting websites and proven lead generation systems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                ['Services', '#services'],
                ['Results', '#results'],
                ['Packages', '#packages'],
                ['Process', '#process'],
                ['FAQ', '#faq'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-sm transition-colors" style={{color:'#94A3B8'}}
                    onMouseEnter={e => e.target.style.color='#C9A84C'}
                    onMouseLeave={e => e.target.style.color='#94A3B8'}
                  >{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-white text-sm mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a href="https://wa.me/447403011267" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm" style={{color:'#94A3B8'}}
                onMouseEnter={e => e.target.style.color='#C9A84C'}
                onMouseLeave={e => e.target.style.color='#94A3B8'}
              >
                <MessageCircle size={16} style={{color:'#C9A84C'}} /> +44 7403 011267
              </a>
              <a href="mailto:hello@primedgedigitals.com"
                className="flex items-center gap-3 text-sm" style={{color:'#94A3B8'}}
                onMouseEnter={e => e.target.style.color='#C9A84C'}
                onMouseLeave={e => e.target.style.color='#94A3B8'}
              >
                <Mail size={16} style={{color:'#C9A84C'}} /> hello@primedgedigitals.com
              </a>
              <p className="text-sm" style={{color:'#64748B'}}>United Kingdom</p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{borderColor:'#1E2D45', color:'#64748B'}}>
          <p>© {year} PrimEdge Digitals. All rights reserved.</p>
          <p>Lead Generation Specialists for UK Estate Agents</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer