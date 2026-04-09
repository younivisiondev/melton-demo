import { useState, useEffect, useRef } from 'react'
import logo from '/dark_logo.png'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  const iframeRef = useRef(null)
  const chatWidgetRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleMessage = (e) => {
      if (!e.data || e.data.type !== 'leadron-widget-resize') return

      const nextHeight = Number(e.data.height)
      if (!Number.isFinite(nextHeight)) return

      const sourceWindow = e.source
      const formIframe = iframeRef.current
      const chatIframe = chatWidgetRef.current

      // Route resize messages to the iframe that sent them.
      if (formIframe && sourceWindow === formIframe.contentWindow) {
        formIframe.style.height = `${Math.max(nextHeight, 200)}px`
        return
      }

      if (chatIframe && sourceWindow === chatIframe.contentWindow) {
        const h = Math.max(nextHeight, 80)
        chatIframe.style.height = `${h > 100 ? Math.max(h, 720) : h}px`
      }
    }
    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe) return

    const onLoad = () => {
      iframe.contentWindow?.postMessage({ type: 'leadron-parent-ready' }, '*')
    }

    iframe.addEventListener('load', onLoad)
    return () => iframe.removeEventListener('load', onLoad)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('active')
        })
      },
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (e, id) => {
    e.preventDefault()
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const faqs = [
    { q: 'Is the case evaluation really free?', a: "Yes. We provide our referral services to injured parties at no cost. Our goal is to connect victims with quality legal representation." },
    { q: 'How do you select attorneys in your network?', a: 'We use a rigorous vetting process including bar standing checks, peer reviews, settlement track records, and client satisfaction scores.' },
    { q: "What if I'm not sure I have a case?", a: "That's exactly why we're here. Submit your details and a legal professional will review them to determine if there is a viable path forward." },
    { q: 'How quickly will I hear from an attorney?', a: 'Most clients are matched and contacted within 24 hours. In urgent cases, we prioritize even faster turnaround.' },
  ]

  return (
    <>
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
        <div className={`max-w-6xl mx-auto px-6 transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'}`}>
          <nav className="flex justify-between items-center">
            <a href="#" onClick={(e) => scrollTo(e, '#')} className="flex items-center">
              <img src={logo} alt="Melton Associates" className="h-8" />
            </a>
            <div className="hidden md:flex items-center gap-8">
              <a href="#how-it-works" onClick={(e) => scrollTo(e, '#how-it-works')} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">How It Works</a>
              <a href="#practice-areas" onClick={(e) => scrollTo(e, '#practice-areas')} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Practice Areas</a>
              <a href="#about" onClick={(e) => scrollTo(e, '#about')} className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">About</a>
              <a href="https://app.meltonassociates.com/marketer" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">For Clients</a>
              <a href="https://app.meltonassociates.com/partner" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 px-4 py-2 rounded-md transition-colors">For Attorneys</a>
            </div>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-slate-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </nav>
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-slate-100 pt-4 flex flex-col gap-3">
              <a href="#how-it-works" onClick={(e) => scrollTo(e, '#how-it-works')} className="text-sm text-slate-600 hover:text-slate-900 transition-colors">How It Works</a>
              <a href="#practice-areas" onClick={(e) => scrollTo(e, '#practice-areas')} className="text-sm text-slate-600 hover:text-slate-900 transition-colors">Practice Areas</a>
              <a href="#about" onClick={(e) => scrollTo(e, '#about')} className="text-sm text-slate-600 hover:text-slate-900 transition-colors">About</a>
              <a href="https://app.meltonassociates.com/marketer" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">For Clients</a>
              <a href="https://app.meltonassociates.com/partner" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-white bg-slate-900 px-4 py-2 rounded-md text-center">For Attorneys</a>
            </div>
          )}
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-4 lg:pt-40 lg:pb-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-accent-50/30"></div>
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-accent-100/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>

        <div className="relative max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-10 reveal">
            <p className="text-sm font-medium text-accent-500 tracking-wide uppercase mb-4">Attorney Referral Network</p>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-slate-900 leading-[1.1] mb-5">
              Injured? We connect you<br className="hidden sm:block" /> with the <span className="font-handwritten text-accent-500 text-5xl sm:text-6xl lg:text-7xl tracking-wide relative -top-1">right</span> attorney.
            </h1>
            <p className="text-lg text-slate-500 max-w-xl mx-auto leading-relaxed mb-8">
              Melton Associates matches personal injury victims with experienced, vetted attorneys in their area. No fees. No obligation.
            </p>
            <div className="flex justify-center gap-3">
              <a href="#contact" onClick={(e) => scrollTo(e, '#contact')} className="inline-flex items-center justify-center gap-2 bg-accent-400 hover:bg-accent-500 text-white font-medium text-sm px-6 py-2.5 rounded-md transition-colors">
                Get Free Case Evaluation
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
              <a href="#how-it-works" onClick={(e) => scrollTo(e, '#how-it-works')} className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-600 font-medium text-sm px-6 py-2.5 rounded-md border border-slate-200 transition-colors">
                How It Works
              </a>
            </div>
          </div>

          <div className="flex justify-center gap-12 mb-10 reveal">
            {[
              { val: '10,000+', label: 'Cases Referred' },
              { val: '500+', label: 'Network Attorneys' },
              { val: '48', label: 'States Covered' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <span className="block text-2xl font-semibold text-slate-900">{s.val}</span>
                <span className="text-xs text-slate-400 mt-0.5 block">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="max-w-xl mx-auto reveal">
            <iframe
              ref={iframeRef}
              src="https://melton-aero.leadron.io/fw/gbAgk6JbfhrmdhwO?style=conversational&theme=light"
              width="100%"
              scrolling="no"
              frameBorder="0"
              allow="clipboard-write"
              style={{ border: "none", background: "transparent", height: 650, minHeight: 200, display: "block", overflow: "hidden" }}
              title="Leadron Free Case Evaluation"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 lg:py-20 border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-center">
            <div className="reveal">
              <p className="text-sm font-medium text-accent-500 tracking-wide uppercase mb-3">How It Works</p>
              <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 mb-4">Four <span className="font-handwritten text-accent-500 text-4xl lg:text-5xl tracking-wide relative -top-0.5">simple</span> steps to representation.</h2>
              <p className="text-base text-slate-500 leading-relaxed">We've streamlined the process so you can focus on recovery while we handle the rest.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-px bg-slate-100 rounded-lg overflow-hidden reveal">
              {[
                { num: '01', title: 'Share Your Story', desc: 'Fill out a brief form about your incident and injuries.' },
                { num: '02', title: 'We Match You', desc: 'Our team identifies the best-fit attorney for your specific case.' },
                { num: '03', title: 'Free Consultation', desc: 'Speak directly with your matched attorney at no cost.' },
                { num: '04', title: 'Expert Advocacy', desc: 'Your attorney fights for maximum compensation on your behalf.' },
              ].map((step) => (
                <div key={step.num} className="bg-white p-7">
                  <span className="text-xs font-medium text-accent-400 mb-3 block">{step.num}</span>
                  <h3 className="text-base font-semibold text-slate-900 mb-1.5">{step.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section id="practice-areas" className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-10 items-start">
            <div className="reveal">
              <p className="text-sm font-medium text-accent-500 tracking-wide uppercase mb-3">Practice Areas</p>
              <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 mb-4">Specialists across every category.</h2>
              <p className="text-base text-slate-500 leading-relaxed">Our network covers the full spectrum of personal injury law, ensuring the right match for your case.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 reveal">
              {['Auto Accidents', 'Truck Accidents', 'Motorcycle', 'Slip & Fall', 'Medical Malpractice', 'Wrongful Death', 'Workplace Injuries', 'Product Liability', 'Dog Bites', 'Nursing Home', 'Brain Injuries', 'Spinal Cord'].map((area) => (
                <div key={area} className="bg-white px-5 py-3.5 rounded-md border border-slate-150 text-sm font-medium text-slate-700 hover:border-accent-300 hover:text-slate-900 transition-colors cursor-default">
                  {area}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Us - with image */}
      <section id="about" className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="reveal">
              <img
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80&auto=format"
                alt="Professional legal consultation"
                className="w-full h-[420px] object-cover rounded-lg"
              />
            </div>
            <div className="reveal">
              <p className="text-sm font-medium text-accent-500 tracking-wide uppercase mb-3">Why Melton Associates</p>
              <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 mb-6">Built on <span className="font-handwritten text-accent-500 text-4xl lg:text-5xl tracking-wide relative -top-0.5">trust</span>, driven by results.</h2>

              <div className="space-y-5">
                {[
                  { title: 'Strictly Vetted Network', desc: 'Every attorney has been reviewed for track record, ethics, and client outcomes.' },
                  { title: 'Fast 24-Hour Matching', desc: 'We typically match you with the right attorney within one business day.' },
                  { title: 'Bilingual Support', desc: 'Spanish-speaking staff and attorneys to serve all communities.' },
                  { title: 'Zero Cost to You', desc: 'Our referral service is completely free for injury victims. Always.' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-1.5 rounded-full bg-accent-300 shrink-0 mt-1" style={{ height: 16 }}></div>
                    <div>
                      <h4 className="text-base font-semibold text-slate-900 mb-0.5">{item.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10 reveal">
            <p className="text-sm font-medium text-accent-500 tracking-wide uppercase mb-3">Testimonials</p>
            <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900">What our clients <span className="font-handwritten text-accent-500 text-4xl lg:text-5xl tracking-wide relative -top-0.5">say</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5 reveal">
            {[
              { quote: "After my accident, I was overwhelmed. Melton Associates took the guesswork out of finding a lawyer. Within hours, I was talking to a top-tier firm.", name: 'Sarah M.', detail: 'Chicago, IL' },
              { quote: "Professional, fast, and completely free as advertised. They matched me with an attorney who truly understood my case.", name: 'James R.', detail: 'Auto Accident \u00b7 FL' },
              { quote: "Settled my case for 3x what I expected. The attorney they connected me with was incredible from start to finish.", name: 'Maria G.', detail: 'Premises Liability \u00b7 TX' },
            ].map((t) => (
              <div key={t.name} className="bg-white border border-slate-100 p-7 rounded-lg">
                <p className="text-base text-slate-600 leading-relaxed mb-5">"{t.quote}"</p>
                <div>
                  <span className="block text-sm font-semibold text-slate-900">{t.name}</span>
                  <span className="text-xs text-slate-400">{t.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Attorney CTA - with image */}
      <section id="attorneys" className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="reveal grid lg:grid-cols-[1.2fr_1fr] gap-0 rounded-lg overflow-hidden">
            <div className="bg-slate-900 p-10 lg:p-14 flex flex-col justify-center">
              <p className="text-sm font-medium text-accent-400 tracking-wide uppercase mb-3">For Legal Professionals</p>
              <h2 className="text-3xl lg:text-4xl font-semibold text-white mb-4 tracking-tight">Are you a personal injury <span className="font-handwritten text-accent-400 text-4xl lg:text-5xl tracking-wide relative -top-0.5">attorney</span>?</h2>
              <p className="text-base text-slate-400 mb-8 leading-relaxed">Join our network and receive high-intent, qualified referrals that grow your practice.</p>
              <div>
                <a href="https://melton-aero.ldrn.io/partner" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-accent-400 hover:bg-accent-300 text-white font-medium text-sm px-7 py-2.5 rounded-md transition-colors">
                  Apply to Join
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </a>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80&auto=format"
              alt="Legal professionals in discussion"
              className="w-full h-full object-cover min-h-[300px]"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_1.5fr] gap-10 items-start">
            <div className="reveal">
              <p className="text-sm font-medium text-accent-500 tracking-wide uppercase mb-3">FAQ</p>
              <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 mb-4">Common questions</h2>
              <p className="text-base text-slate-500 leading-relaxed">Everything you need to know about our referral process and what to expect.</p>
            </div>
            <div className="reveal divide-y divide-slate-200">
              {faqs.map((faq, i) => (
                <div key={i}>
                  <button onClick={() => toggleFaq(i)} className="w-full flex justify-between items-center py-5 text-left text-base font-medium text-slate-900 hover:text-slate-600 transition-colors cursor-pointer">
                    {faq.q}
                    <svg className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ml-4 ${openFaq === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                  <div className="overflow-hidden transition-all duration-200" style={{ maxHeight: openFaq === i ? '200px' : '0px' }}>
                    <p className="pb-5 text-sm text-slate-500 leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 pt-14 pb-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-10">
            <div>
              <img src={logo} alt="Melton Associates" className="h-6 brightness-0 invert mb-4" />
              <p className="text-sm text-slate-500 leading-relaxed">Connecting injury victims with the justice they deserve.</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="text-sm text-slate-500 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#how-it-works" className="text-sm text-slate-500 hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#practice-areas" className="text-sm text-slate-500 hover:text-white transition-colors">Practice Areas</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">Attorney Terms</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Contact</h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                1-800-MELTON-LAW<br />
                support@meltonassoc.com<br />
                New York, NY 10001
              </p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
            <p className="text-xs text-slate-600">&copy; 2026 Melton Associates. All rights reserved.</p>
            <p className="text-xs text-slate-600 max-w-lg text-right leading-relaxed">
              Melton Associates is an attorney referral service, not a law firm. Past results do not guarantee future outcomes.
            </p>
          </div>
        </div>
      </footer>

      {/* Leadron Chat Widget */}
      <iframe
        id="leadron-chat-widget"
        ref={chatWidgetRef}
        src="https://melton-aero.leadron.io/chat-widget/melton-aero-deaf68a1"
        style={{ position: 'fixed', bottom: 0, right: 0, width: 420, height: 80, border: 'none', zIndex: 9999, background: 'transparent' }}
        allow="microphone"
        scrolling="no"
      />
    </>
  )
}

export default App
