'use client'

import { useState, useEffect } from 'react'

const serif = 'font-[family-name:var(--font-cormorant)]'
const sans = 'font-[family-name:var(--font-dm-sans)]'

const SETS = [
  {
    name: 'Classic Set',
    duration: '90–120m',
    price: '£35',
    desc: 'Natural, mascara-effect lashes. One extension applied to each natural lash for a clean, defined look — perfect for everyday wear.',
    detail: 'Length · Curl · Thickness all tailored to you',
  },
  {
    name: 'Hybrid Set',
    duration: '100–120m',
    price: '£35',
    desc: 'The best of both worlds. A mix of classic and volume fans for added texture and depth — more glamour than classic, softer than full volume.',
    detail: 'Classic base · Volume fans · Textured finish',
  },
  {
    name: 'Volume Set',
    duration: '120–150m',
    price: '£35',
    desc: 'Fuller, fluffier lashes with a dramatic yet natural finish. Handmade fans of ultra-fine lashes for a voluminous look with no damage to your natural lash.',
    detail: '2D–6D fans · Fluffy finish · Lightweight',
  },
  {
    name: 'Mega Volume Set',
    duration: '150–180m',
    price: '£35',
    desc: 'Maximum drama, maximum glamour. The fullest, most intense lash look — bold, striking and completely bespoke to your eye shape.',
    detail: '6D–16D fans · Maximum volume · Bold & fierce',
  },
]

const FAQS = [
  { q: 'How long do lash extensions last?', a: 'With proper aftercare, a full set typically lasts 4–6 weeks before an infill is needed. Natural lash shedding means some extensions will fall as your own lashes do — infills every 2–3 weeks keep them looking fresh.' },
  { q: 'Will lash extensions damage my natural lashes?', a: 'Not when applied correctly. Extensions are attached one-to-one (or fans to single lashes for volume) using a safe adhesive. As long as you follow the aftercare guidance and don\'t pick or pull, your natural lashes remain healthy.' },
  { q: 'What is the difference between classic, hybrid, volume and mega volume?', a: 'Classic gives a natural mascara look. Hybrid blends classic and volume for texture. Volume uses handmade fans for a fuller, fluffier finish. Mega volume is the most dramatic — maximum density and impact. All sets are £35 so it\'s simply about the look you want.' },
  { q: 'How do I prepare for my appointment?', a: 'Arrive with clean, makeup-free lashes. Avoid caffeine before your appointment if possible — it can cause eye fluttering. Remove contact lenses before you arrive and wear comfortable clothing, as you\'ll be lying down for the full treatment time.' },
  { q: 'What aftercare do I need to follow?', a: 'Keep lashes dry for the first 24 hours. Avoid oil-based products around the eye area. Sleep on your back where possible. Brush lashes daily with a clean spoolie. No mascara on the extensions — they don\'t need it.' },
  { q: 'Are lash extensions suitable for everyone?', a: 'Most people are suitable for lash extensions. If you have very sparse or short natural lashes, a consultation can help determine the best style for you. Please let us know of any eye conditions or allergies before booking.' },
  { q: 'Where are you based?', a: 'Lashé by Raé is based in Market Harborough, Leicestershire LE16. The exact address is shared once your appointment is confirmed.' },
  { q: 'What is your cancellation policy?', a: '24 hours\' notice is required for cancellations or rescheduling. A deposit may be required to secure your appointment — this is deducted from the treatment cost on the day.' },
]

export default function LasheByRaePage() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setFormStatus('sending')
    try {
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      setFormStatus(res.ok ? 'sent' : 'error')
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <>
      {/* NAV */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#FAF3EE]/95 backdrop-blur-md border-b border-[#E4D0C0]' : ''}`}>
        <nav className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between py-5 md:py-6">
          <a href="#" className={`${serif} text-[#FAF3EE] text-lg font-light tracking-[0.18em] italic transition-colors duration-500 ${scrolled ? '!text-[#1C0F0A]' : ''}`}>
            Lash&eacute; by Ra&eacute;
          </a>
          <ul className="hidden md:flex items-center gap-10">
            {[['Lashes', '#lashes'], ['About', '#about'], ['FAQ', '#faq'], ['Book', '#contact']].map(([l, h]) => (
              <li key={l}>
                <a href={h} className={`${sans} text-sm tracking-[0.06em] hover:text-[#1C0F0A] transition-colors duration-200 ${scrolled ? 'text-[#7A5A4A]' : 'text-[#FAF3EE]/70'}`}>{l}</a>
              </li>
            ))}
          </ul>
          <div className="hidden md:block">
            <a href="#contact" className={`${sans} text-sm font-semibold tracking-[0.08em] px-6 py-3 transition-colors duration-200 ${scrolled ? 'bg-[#B8845A] text-[#FAF3EE] hover:bg-[#A07248]' : 'bg-[#FAF3EE]/10 border border-[#FAF3EE]/20 text-[#FAF3EE] hover:bg-[#FAF3EE]/20'}`}>
              Book Now
            </a>
          </div>
          <button className={`md:hidden p-2 flex flex-col gap-1.5 transition-colors duration-500 ${scrolled ? 'text-[#1C0F0A]' : 'text-[#FAF3EE]'}`} aria-label="Open menu" onClick={() => setMobileOpen(true)}>
            <span className="block w-6 h-px bg-current" />
            <span className="block w-4 h-px bg-current" />
            <span className="block w-6 h-px bg-current" />
          </button>
        </nav>
      </header>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] bg-[#FAF3EE] flex flex-col items-center justify-center gap-8">
          <button className="absolute top-6 right-6 text-[#1C0F0A] text-2xl" onClick={() => setMobileOpen(false)}>✕</button>
          {[['Lashes', '#lashes'], ['About', '#about'], ['FAQ', '#faq'], ['Book', '#contact']].map(([l, h]) => (
            <a key={l} href={h} onClick={() => setMobileOpen(false)} className={`${serif} text-3xl italic text-[#1C0F0A] hover:text-[#B8845A] transition-colors`}>{l}</a>
          ))}
          <a href="#contact" onClick={() => setMobileOpen(false)} className={`${sans} mt-4 bg-[#B8845A] text-[#FAF3EE] text-sm font-semibold tracking-[0.08em] px-8 py-4`}>Book Now</a>
        </div>
      )}

      <main>

        {/* HERO */}
        <section className="relative min-h-screen flex items-center pt-24 pb-16 md:pt-36 md:pb-24 px-6 lg:px-12 overflow-hidden" style={{ background: '#1C0F0A' }}>
          {/* Contained photo panel — desktop only */}
          <div className="absolute hidden lg:block pointer-events-none" style={{ right: '4%', top: '10%', bottom: '10%', width: '36%' }}>
            <img
              src="/hero.jpg"
              alt="Lashé by Raé"
              className="w-full h-full object-cover object-center"
              style={{ display: 'block' }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #1C0F0A 0%, rgba(28,15,10,0.6) 25%, transparent 55%)' }} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(28,15,10,0.4) 0%, transparent 15%, transparent 85%, rgba(28,15,10,0.4) 100%)' }} />
          </div>
          {/* Mobile: pure dark */}
          <div className="absolute inset-0 lg:hidden pointer-events-none" style={{ background: '#1C0F0A' }} />
          {/* Ambient glow */}
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 50% 60% at 75% 50%, rgba(184,132,90,0.07) 0%, transparent 70%)' }} />

          <div className="max-w-7xl mx-auto w-full relative z-10">
            <p className={`${sans} text-[#D4A882] text-xs font-medium tracking-[0.3em] uppercase mb-8 md:mb-10 flex items-center gap-4`}>
              <span className="w-10 h-px bg-[#D4A882] flex-shrink-0" />
              Lash Extensions &middot; Market Harborough
            </p>
            <h1 className={`${serif} text-[clamp(2.4rem,5.5vw,6.25rem)] font-light text-[#FAF3EE] leading-[1.08] tracking-[0.025em] mb-7 md:mb-10`}>
              Lashes that frame you.<br />
              <em className="not-italic text-[#D4A882]">Beautifully.</em>
            </h1>
            <div className="max-w-2xl">
              <p className={`${sans} text-[#FAF3EE]/55 text-base md:text-xl leading-relaxed mb-8 md:mb-14`}>
                Luxury lash extensions in a private studio in Market Harborough. Every set is tailored to your eye shape, lifestyle and the look you want — from naturally defined to full glamour. All sets £35.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-5">
                <a href="#contact" className={`${sans} bg-[#B8845A] text-[#FAF3EE] text-sm font-semibold tracking-[0.08em] px-8 py-4 md:px-10 md:py-5 hover:bg-[#A07248] transition-colors duration-200 text-center`}>
                  Book Your Set
                </a>
                <a href="#lashes" className={`${sans} border border-[#FAF3EE]/20 text-[#FAF3EE]/60 text-sm font-medium tracking-[0.08em] px-8 py-4 md:px-10 md:py-5 hover:border-[#B8845A] hover:text-[#D4A882] transition-all duration-200 text-center`}>
                  View Sets
                </a>
              </div>
            </div>

            <div className="mt-12 md:mt-24 pt-8 md:pt-10 border-t border-[#FAF3EE]/10 grid grid-cols-3 gap-6 md:gap-10 max-w-xs md:max-w-sm">
              {[['All Sets', '£35'], ['4', 'Styles'], ['Private', 'Studio']].map(([num, label]) => (
                <div key={num + label}>
                  <div className={`${serif} text-2xl md:text-3xl text-[#FAF3EE] font-light`}>{num}</div>
                  <div className={`${sans} text-[#D4A882]/60 text-[9px] md:text-xs tracking-[0.06em] uppercase mt-1 md:mt-1.5`}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TICKER */}
        <section className="bg-[#B8845A]">
          <div className="py-4 md:py-5 overflow-x-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <div className="flex items-center gap-x-8 md:gap-x-12 px-6 lg:px-12 min-w-max md:min-w-0 md:justify-center">
              {['Lash Extensions', '·', 'Classic', '·', 'Hybrid', '·', 'Volume', '·', 'Mega Volume', '·', 'Market Harborough'].map((t, i) => (
                <span key={i} className={`${sans} text-[10px] font-medium tracking-[0.4em] uppercase whitespace-nowrap ${t === '·' ? 'text-[#FAF3EE]/40' : 'text-[#FAF3EE]'}`}>{t}</span>
              ))}
            </div>
          </div>
        </section>

        {/* LASH SETS */}
        <section id="lashes" className="py-16 md:py-28 lg:py-32 px-6 lg:px-12 bg-[#F0E4D8]">
          <div className="max-w-7xl mx-auto">
            <div className="mb-10 md:mb-16 lg:mb-20">
              <p className={`${sans} text-[#B8845A] text-xs font-medium tracking-[0.3em] uppercase mb-5`}>Lash Extensions</p>
              <h2 className={`${serif} text-4xl md:text-5xl lg:text-6xl font-light text-[#1C0F0A]`}>
                Every set, tailored<br />
                <em className="not-italic text-[#B8845A]">to your eyes.</em>
              </h2>
              <p className={`${sans} text-[#7A5A4A] text-base leading-relaxed mt-5 max-w-xl`}>
                All sets are £35 — the difference is the look. Choose your style and it&apos;ll be tailored to your eye shape and natural lash.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-px bg-[#E4D0C0]">
              {SETS.map((item, i) => (
                <div key={item.name} className={`p-6 md:p-10 lg:p-12 flex flex-col justify-between ${i % 2 === 0 ? 'bg-[#FAF3EE]' : 'bg-[#F0E4D8]'}`}>
                  <div>
                    <div className="flex items-center justify-between mb-5 md:mb-6">
                      <p className={`${sans} text-[#7A5A4A] text-[10px] tracking-[0.2em] uppercase opacity-50`}>{item.duration}</p>
                    </div>
                    <h3 className={`${serif} text-2xl md:text-3xl font-medium text-[#1C0F0A] mb-3`}>{item.name}</h3>
                    <p className={`${sans} text-[#7A5A4A] text-sm leading-relaxed mb-4`}>{item.desc}</p>
                    <p className={`${sans} text-[#B8845A] text-[10px] tracking-[0.12em] uppercase opacity-70 mb-8 md:mb-12`}>{item.detail}</p>
                  </div>
                  <div className={`${serif} text-5xl md:text-6xl font-light text-[#1C0F0A]`}>{item.price}</div>
                </div>
              ))}
            </div>

            <p className={`${sans} text-center text-[#7A5A4A] text-sm mt-8 md:mt-10 opacity-60`}>
              All sets include a consultation on arrival. Cash, card and bank transfer accepted.
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-16 md:py-28 lg:py-32 px-6 lg:px-12 bg-[#FAF3EE]">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-28 items-center">
            <div>
              <p className={`${sans} text-[#B8845A] text-xs font-medium tracking-[0.3em] uppercase mb-5`}>About</p>
              <h2 className={`${serif} text-4xl md:text-5xl lg:text-6xl font-light text-[#1C0F0A] leading-tight mb-6 md:mb-8`}>
                Lashes made for<br />
                <em className="not-italic text-[#B8845A]">the way you live.</em>
              </h2>
              <p className={`${sans} text-[#7A5A4A] leading-relaxed mb-5 md:mb-6`}>
                Lash&eacute; by Ra&eacute; was built on one belief — that your lashes should work for your life. Whether you want something barely-there and natural or full, striking drama, every set starts with understanding exactly what you want.
              </p>
              <p className={`${sans} text-[#7A5A4A] leading-relaxed mb-5 md:mb-6`}>
                Appointments are one-to-one in a calm private studio in Market Harborough. No rushing, no guesswork — just precise, meticulous lash work that lasts.
              </p>
              <p className={`${sans} text-[#7A5A4A] leading-relaxed mb-8 md:mb-12`}>
                All four styles — classic, hybrid, volume and mega volume — are £35. Because the look you want shouldn&apos;t cost more just because it&apos;s different.
              </p>
              <a href="#contact" className={`${sans} bg-[#B8845A] text-[#FAF3EE] text-sm font-semibold tracking-[0.08em] px-8 py-4 md:px-10 md:py-5 hover:bg-[#A07248] transition-colors duration-200 inline-block`}>
                Book Your Set
              </a>
            </div>
            <div className="flex justify-center mb-10 md:mb-14">
              <img
                src="/logo.png"
                alt="Lashé by Raé"
                className="w-40 md:w-48"
              />
            </div>
            <div className="space-y-5 md:space-y-6">
              {[
                ['Fully tailored to you', 'Every set is adapted to your eye shape, natural lash and the look you want. No two sets are the same.'],
                ['Lightweight & safe', 'Extensions applied using a safe, professional adhesive. With correct aftercare, your natural lashes remain completely healthy.'],
                ['All styles, one price', 'Classic, hybrid, volume or mega volume — every set is £35. The look you want, at a price that makes sense.'],
                ['Private studio, Market Harborough', 'A quiet, one-to-one space in Market Harborough, LE16. Address confirmed after booking.'],
              ].map(([title, body]) => (
                <div key={title} className="flex items-start gap-5 border-b border-[#E4D0C0] pb-5 md:pb-6 last:border-0 last:pb-0">
                  <div className="w-5 h-5 border border-[#B8845A] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" stroke="#B8845A" fill="none" strokeWidth={2.5}>
                      <polyline points="2,6 5,9 10,3" />
                    </svg>
                  </div>
                  <div>
                    <div className={`${sans} text-[#1C0F0A] text-sm font-medium`}>{title}</div>
                    <div className={`${sans} text-[#7A5A4A] text-sm leading-relaxed mt-1`}>{body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="py-16 md:py-28 lg:py-32 px-6 lg:px-12 bg-[#F0E4D8]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-10 md:mb-16 lg:mb-20">
              <div className="max-w-2xl">
                <p className={`${sans} text-[#B8845A] text-xs font-medium tracking-[0.3em] uppercase mb-5`}>The Work</p>
                <h2 className={`${serif} text-4xl md:text-5xl lg:text-6xl font-light text-[#1C0F0A]`}>
                  Real lashes.<br />
                  <em className="not-italic text-[#B8845A]">Real results.</em>
                </h2>
                <p className={`${sans} text-[#7A5A4A] text-base leading-relaxed mt-5`}>
                  From the studio — every set applied with precision and care in Market Harborough.
                </p>
              </div>
              <a href="#contact" className={`${sans} text-sm font-medium tracking-[0.06em] text-[#7A5A4A] hover:text-[#B8845A] transition-colors self-start md:self-end flex-shrink-0`}>
                Book yours →
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#E4D0C0]">
              {[
                { label: 'Classic', gradient: 'linear-gradient(135deg, #F0E4D8 0%, #E0C8B0 100%)', light: true },
                { label: 'Hybrid', gradient: 'linear-gradient(135deg, #2A1808 0%, #5C3A20 100%)', light: false },
                { label: 'Volume', gradient: 'linear-gradient(135deg, #1C0F0A 0%, #3C2010 100%)', light: false },
                { label: 'Mega Volume', gradient: 'linear-gradient(135deg, #D4A882 0%, #F0E4D8 100%)', light: true },
              ].map((item, i) => (
                <div key={i} className="relative aspect-[3/4] overflow-hidden group cursor-pointer flex flex-col justify-end p-4 md:p-6" style={{ background: item.gradient }}>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ background: item.light ? '#1C0F0A' : '#FAF3EE' }} />
                  <span className={`${sans} text-[9px] md:text-[10px] tracking-[0.2em] uppercase relative z-10 ${item.light ? 'text-[#7A5A4A]/70' : 'text-[#FAF3EE]/70'}`}>{item.label}</span>
                </div>
              ))}
            </div>

            <p className={`${sans} text-center text-[#7A5A4A] text-sm mt-8 md:mt-10 opacity-50`}>
              Follow on Instagram for the latest work →&nbsp;
              <a href="https://instagram.com/lashebyrae" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity" style={{ color: '#B8845A' }}>@lashebyrae</a>
            </p>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-16 md:py-28 lg:py-32 px-6 lg:px-12 bg-[#FAF3EE]">
          <div className="max-w-7xl mx-auto">
            <div className="mb-10 md:mb-16 lg:mb-20">
              <p className={`${sans} text-[#B8845A] text-xs font-medium tracking-[0.3em] uppercase mb-5`}>How It Works</p>
              <h2 className={`${serif} text-4xl md:text-5xl lg:text-6xl font-light text-[#1C0F0A]`}>
                Simple. Personal.<br />
                <em className="not-italic text-[#B8845A]">From start to finish.</em>
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#E4D0C0]">
              {[
                ['01', 'Book', 'Send a message via the form or Instagram. You\'ll hear back quickly to confirm your appointment and receive the studio address.'],
                ['02', 'Consult', 'We\'ll talk through the look you want — style, length, curl and thickness — so the set is completely tailored to you before we begin.'],
                ['03', 'Lashes', 'Lie back, relax and let the magic happen. Precise, meticulous lash application from start to finish.'],
                ['04', 'Aftercare', 'Leave with full lashes and an aftercare guide. Keep infills booked every 2–3 weeks to keep them looking perfect.'],
              ].map(([step, title, body]) => (
                <div key={step} className="bg-[#FAF3EE] p-6 md:p-10">
                  <div className={`${serif} text-4xl md:text-5xl font-light text-[#B8845A] opacity-25 mb-5 md:mb-8 select-none`}>{step}</div>
                  <h3 className={`${serif} text-lg md:text-xl font-medium text-[#1C0F0A] mb-2 md:mb-3`}>{title}</h3>
                  <p className={`${sans} text-[#7A5A4A] text-xs md:text-sm leading-relaxed`}>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA STRIP */}
        <section className="py-12 md:py-20 lg:py-24 px-6 lg:px-12 bg-[#B8845A]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-8">
            <div>
              <h2 className={`${serif} text-3xl md:text-4xl lg:text-5xl font-light text-[#FAF3EE]`}>
                Ready for your lashes?
              </h2>
              <p className={`${sans} text-[#FAF3EE] mt-2 md:mt-3 text-sm opacity-70`}>
                All sets £35 · Market Harborough, Leicestershire.
              </p>
            </div>
            <a href="#contact" className={`${sans} bg-[#FAF3EE] text-[#1C0F0A] text-sm font-semibold tracking-[0.08em] px-8 py-4 md:px-10 md:py-5 hover:bg-[#F0E4D8] transition-colors duration-200 whitespace-nowrap flex-shrink-0`}>
              Book Now
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 md:py-28 lg:py-32 px-6 lg:px-12 bg-[#F0E4D8]">
          <div className="max-w-7xl mx-auto">
            <div className="mb-10 md:mb-14 lg:mb-16">
              <p className={`${sans} text-[#B8845A] text-xs font-medium tracking-[0.3em] uppercase mb-5`}>FAQ</p>
              <h2 className={`${serif} text-4xl md:text-5xl lg:text-6xl font-light text-[#1C0F0A]`}>
                Questions we<br />
                <em className="not-italic text-[#B8845A]">get asked a lot</em>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-px bg-[#E4D0C0]">
              {FAQS.map(({ q, a }) => (
                <div key={q} className="bg-[#F0E4D8] p-6 md:p-10 lg:p-12 hover:bg-[#EAD8C8] transition-colors duration-300">
                  <h3 className={`${serif} text-lg md:text-xl font-medium text-[#1C0F0A] mb-3 md:mb-4`}>{q}</h3>
                  <p className={`${sans} text-[#7A5A4A] text-sm leading-relaxed`}>{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-16 md:py-28 lg:py-32 px-6 lg:px-12 bg-[#F0E4D8]">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-28 items-start">
            <div>
              <p className={`${sans} text-[#B8845A] text-xs font-medium tracking-[0.3em] uppercase mb-5`}>Book a Set</p>
              <h2 className={`${serif} text-4xl md:text-5xl lg:text-6xl font-light text-[#1C0F0A] mb-6 md:mb-8`}>
                Let&apos;s get your<br />
                <em className="not-italic text-[#B8845A]">lashes done.</em>
              </h2>
              <p className={`${sans} text-[#7A5A4A] leading-relaxed mb-8 md:mb-12`}>
                Send a message with your preferred date and the style you&apos;re interested in. You&apos;ll hear back quickly to confirm your appointment and receive the studio address.
              </p>
              <div className="space-y-5 md:space-y-6">
                {[
                  ['Market Harborough Studio', 'Exact address shared after booking · LE16'],
                  ['All sets £35', 'Classic · Hybrid · Volume · Mega Volume'],
                  ['Quick response', 'You\'ll hear back within 24 hours'],
                  ['Cash, card or bank transfer', 'Payment on the day · Deposit may be required'],
                ].map(([title, sub]) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="w-5 h-5 border border-[#B8845A] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" stroke="#B8845A" fill="none" strokeWidth={2.5}>
                        <polyline points="2,6 5,9 10,3" />
                      </svg>
                    </div>
                    <div>
                      <div className={`${sans} text-[#1C0F0A] text-sm font-medium`}>{title}</div>
                      <div className={`${sans} text-[#7A5A4A] text-xs mt-1 opacity-70`}>{sub}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10 md:mt-12 pt-8 md:pt-10 border-t border-[#E4D0C0]">
                <p className={`${sans} text-[#7A5A4A] text-xs tracking-[0.2em] uppercase opacity-60 mb-5`}>Follow on Instagram</p>
                <a href="https://instagram.com/lashebyrae" target="_blank" rel="noopener noreferrer" className={`${sans} text-[#B8845A] text-sm font-medium hover:opacity-70 transition-opacity`}>
                  @lashebyrae →
                </a>
              </div>
            </div>

            <div className="bg-[#FAF3EE] border border-[#E4D0C0] p-6 md:p-8 lg:p-12">
              {formStatus === 'sent' ? (
                <div className="text-center py-16 md:py-20">
                  <div className={`${serif} text-4xl text-[#B8845A] mb-4`}>Thank you.</div>
                  <p className={`${sans} text-[#7A5A4A] text-sm`}>You&apos;ll hear back within 24 hours to confirm your appointment.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`${sans} block text-xs font-medium tracking-[0.1em] uppercase text-[#7A5A4A] mb-2`}>Name</label>
                      <input type="text" required placeholder="Jane Smith" value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        className={`${sans} w-full bg-[#F0E4D8] border border-[#E4D0C0] text-[#1C0F0A] text-sm px-4 py-3.5 placeholder:text-[#7A5A4A]/30 focus:border-[#B8845A] focus:outline-none transition-colors`}
                      />
                    </div>
                    <div>
                      <label className={`${sans} block text-xs font-medium tracking-[0.1em] uppercase text-[#7A5A4A] mb-2`}>Email</label>
                      <input type="email" required placeholder="jane@email.com" value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        className={`${sans} w-full bg-[#F0E4D8] border border-[#E4D0C0] text-[#1C0F0A] text-sm px-4 py-3.5 placeholder:text-[#7A5A4A]/30 focus:border-[#B8845A] focus:outline-none transition-colors`}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`${sans} block text-xs font-medium tracking-[0.1em] uppercase text-[#7A5A4A] mb-2`}>Phone</label>
                      <input type="tel" placeholder="+44 7700 000000" value={form.phone}
                        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                        className={`${sans} w-full bg-[#F0E4D8] border border-[#E4D0C0] text-[#1C0F0A] text-sm px-4 py-3.5 placeholder:text-[#7A5A4A]/30 focus:border-[#B8845A] focus:outline-none transition-colors`}
                      />
                    </div>
                    <div>
                      <label className={`${sans} block text-xs font-medium tracking-[0.1em] uppercase text-[#7A5A4A] mb-2`}>Style</label>
                      <select required value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))}
                        className={`${sans} w-full bg-[#F0E4D8] border border-[#E4D0C0] text-[#1C0F0A] text-sm px-4 py-3.5 focus:border-[#B8845A] focus:outline-none transition-colors appearance-none`}
                      >
                        <option value="" disabled>Select...</option>
                        <option>Classic Set — £35</option>
                        <option>Hybrid Set — £35</option>
                        <option>Volume Set — £35</option>
                        <option>Mega Volume Set — £35</option>
                        <option>Not sure — happy to chat</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className={`${sans} block text-xs font-medium tracking-[0.1em] uppercase text-[#7A5A4A] mb-2`}>Message</label>
                    <textarea rows={5} required placeholder="Preferred date, any lash concerns or anything you'd like us to know..." value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      className={`${sans} w-full bg-[#F0E4D8] border border-[#E4D0C0] text-[#1C0F0A] text-sm px-4 py-3.5 placeholder:text-[#7A5A4A]/30 focus:border-[#B8845A] focus:outline-none transition-colors resize-y`}
                    />
                  </div>
                  {formStatus === 'error' && (
                    <p className={`${sans} text-sm text-red-500`}>Something went wrong — please try again or message on Instagram.</p>
                  )}
                  <button type="submit" disabled={formStatus === 'sending'}
                    className={`${sans} w-full bg-[#B8845A] text-[#FAF3EE] text-sm font-semibold tracking-[0.08em] py-4 hover:bg-[#A07248] transition-colors duration-200 disabled:opacity-60`}
                  >
                    {formStatus === 'sending' ? 'Sending...' : 'Send Booking Request →'}
                  </button>
                  <p className={`${sans} text-center text-[#7A5A4A] text-xs opacity-50`}>
                    You&apos;ll hear back within 24 hours · Address shared on booking
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#FAF3EE]/10 px-6 lg:px-12 py-8 md:py-10 bg-[#1C0F0A]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-5 text-center md:text-left">
          <div className={`${serif} text-[#FAF3EE] text-base italic font-light tracking-[0.1em]`}>Lash&eacute; by Ra&eacute;</div>
          <p className={`${sans} text-[#FAF3EE]/30 text-xs`}>© 2026 Lashé by Raé · Market Harborough · All rights reserved.</p>
          <p className={`${sans} text-[#FAF3EE]/30 text-xs`}>Website by <a href="https://thewebproject.uk" className="text-[#D4A882] hover:opacity-70 transition-opacity">The Web Project</a></p>
        </div>
      </footer>
    </>
  )
}
