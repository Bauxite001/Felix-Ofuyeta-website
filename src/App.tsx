import { useState, useEffect, useRef } from 'react'

// Image imports
import familyPhoto from '@/imports/image.png'
import perfReno from '@/imports/image-1.png'
import perfLounge from '@/imports/image-2.png'
import perfRooftop from '@/imports/image-3.png'
import perfChateau from '@/imports/image-4.png'
import portraitKing from '@/imports/image-5.png'
import signatureLogo from '@/imports/image-7.png'
import galleryImg1 from '@/imports/image-8.png'
import galleryImg2 from '@/imports/image-9.png'
import galleryImg3 from '@/imports/image-10.png'
import galleryImg4 from '@/imports/image-11.png'

// ─── Types ───────────────────────────────────────────────────────────────────

interface ChatMessage {
  role: 'user' | 'assistant'
  text: string
}

interface VideoCard {
  thumbnail: string
  title: string
  venue: string
  duration: string
  views: string
}

// ─── Data ────────────────────────────────────────────────────────────────────

const videos: VideoCard[] = [
  { thumbnail: perfReno, title: 'Reno Uncut', venue: 'Reno Corporate Night', duration: '4:32', views: '12K' },
  { thumbnail: perfLounge, title: 'Acoustic Sessions', venue: 'Sky Lounge Lagos', duration: '6:18', views: '8.4K' },
  { thumbnail: perfRooftop, title: 'Rooftop Chronicles', venue: 'Victoria Island Rooftop', duration: '5:02', views: '21K' },
  { thumbnail: perfChateau, title: 'Chateau Grand Gala', venue: 'Chateau Lagos', duration: '7:45', views: '34K' },
]

const philosophyValues = [
  { title: 'Integrity', body: 'Every decision, every word, every action rooted in truth.' },
  { title: 'Excellence', body: 'Ordinary is never an option. The standard is always the summit.' },
  { title: 'Leadership', body: 'Real leaders lift others before they lift themselves.' },
  { title: 'Family', body: 'The greatest empire I have built lives at home.' },
]

const timeline = [
  { year: '2005', label: 'First Stage', desc: 'Performed at a local church event in Lagos and never looked back.' },
  { year: '2010', label: 'Professional Artist', desc: 'Signed first professional deal, released debut EP to critical acclaim.' },
  { year: '2014', label: 'Entrepreneur', desc: 'Founded first business venture, merging creative leadership with commerce.' },
  { year: '2018', label: 'Husband & Father', desc: 'Married the love of his life and welcomed his greatest achievement.' },
  { year: '2021', label: 'Creative Visionary', desc: 'Expanded brand to mentorship, media and executive entertainment.' },
  { year: '2024', label: 'Legacy Chapter', desc: 'Honoured with traditional title, cementing cultural significance.' },
]

const quotes = [
  '"Excellence is not an act. It is a habit carved in discipline and devotion."',
  '"Legacy is built daily — in the quiet moments no one sees."',
  '"Lead with vision. Serve with humility. Win with character."',
  '"Success begins where comfort ends."',
  '"The world will remember how you made people feel."',
]

const chatResponses: Record<string, string> = {
  default: "Thank you for reaching out! I'm here to tell you more about Felix Shyne — his music, his journey, and how you can connect with him. What would you like to know?",
  music: "Felix Shyne is a multifaceted performing artist known for captivating live performances across corporate events, galas, and intimate venues. His sound blends soulful depth with contemporary energy.",
  contact: "You can connect with Felix for bookings, collaborations or speaking engagements via the contact form below, or reach out on social media @felixshyne.",
  family: "Family is the cornerstone of everything Felix does. He is a devoted husband and father who believes the greatest legacy is the one built at home.",
  entrepreneur: "Beyond the stage, Felix is a seasoned entrepreneur and creative leader who has built businesses at the intersection of entertainment, media and mentorship.",
  hello: "Hello! Welcome to Felix Shyne's world. How can I assist you today? Feel free to ask about his music, performances, journey or how to book him.",
  booking: "For performance bookings and event appearances, please use the contact form at the bottom of this page or email the team directly. Felix performs at corporate events, galas, and private experiences.",
  performance: "Felix has graced stages at premium venues including sky lounges, corporate galas, rooftop events and grand ceremonies. Each performance is a bespoke, unforgettable experience.",
}

function getChatResponse(input: string): string {
  const lower = input.toLowerCase()
  if (/hello|hi|hey|good/.test(lower)) return chatResponses.hello
  if (/music|song|sing|artist|sound/.test(lower)) return chatResponses.music
  if (/contact|email|reach|get in touch/.test(lower)) return chatResponses.contact
  if (/family|wife|child|father|husband/.test(lower)) return chatResponses.family
  if (/business|entrepreneur|company|venture/.test(lower)) return chatResponses.entrepreneur
  if (/book|hire|event|show|appearance/.test(lower)) return chatResponses.booking
  if (/perform|stage|live|concert|gala/.test(lower)) return chatResponses.performance
  return chatResponses.default
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function Nav({ activeSection }: { activeSection: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['About', 'Philosophy', 'Performances', 'Family', 'Contact']

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'all 0.4s ease',
        backgroundColor: scrolled ? 'rgba(255,255,255,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(200,169,106,0.2)' : 'none',
        padding: '0 40px',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        <img src={signatureLogo} alt="Felix Shyne signature" style={{ height: 115, objectFit: 'contain', filter: scrolled ? 'none' : 'invert(1) brightness(10)' }} />

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 36, alignItems: 'center' }} className="hidden md:flex">
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: scrolled ? '#111' : '#fff',
                textDecoration: 'none',
                transition: 'color 0.2s',
                borderBottom: activeSection === link.toLowerCase() ? '1px solid #C8A96A' : '1px solid transparent',
                paddingBottom: 2,
              }}
            >
              {link}
            </a>
          ))}
          <a
            href="#about"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#111',
              backgroundColor: '#C8A96A',
              padding: '10px 22px',
              borderRadius: 4,
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              transition: 'opacity 0.2s',
            }}
          >
            Meet Felix
          </a>
        </div>

        {/* Mobile "Meet Felix" button */}
        <a
          href="#about"
          onClick={() => setMenuOpen(false)}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#111',
            backgroundColor: '#C8A96A',
            padding: '9px 18px',
            borderRadius: 4,
            textDecoration: 'none',
          }}
          className="flex md:hidden"
        >
          Meet Felix
        </a>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ backgroundColor: '#fff', borderTop: '1px solid #f0f0f0', padding: '20px 40px' }}>
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{ display: 'block', padding: '12px 0', fontFamily: 'Inter, sans-serif', fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#111', textDecoration: 'none', borderBottom: '1px solid #f5f5f5' }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

function VideoThumbnail({ video }: { video: VideoCard }) {
  const [hovered, setHovered] = useState(false)
  const [playing, setPlaying] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ borderRadius: 16, overflow: 'hidden', position: 'relative', cursor: 'pointer', background: '#111' }}
    >
      {/* Thumbnail image */}
      <div style={{ position: 'relative', aspectRatio: '9/16', overflow: 'hidden' }}>
        <img
          src={video.thumbnail}
          alt={video.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s ease',
            transform: hovered ? 'scale(1.06)' : 'scale(1)',
          }}
        />

        {/* Dark gradient overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)',
        }} />

        {/* Gold top-right duration badge */}
        <div style={{
          position: 'absolute',
          top: 14,
          right: 14,
          background: 'rgba(200,169,106,0.9)',
          color: '#111',
          fontFamily: 'Inter, sans-serif',
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: '0.08em',
          padding: '3px 10px',
          borderRadius: 20,
        }}>
          {video.duration}
        </div>

        {/* Play button */}
        <div
          onClick={() => setPlaying(!playing)}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) scale(${hovered ? 1.1 : 1})`,
            transition: 'transform 0.3s ease, opacity 0.3s ease',
            width: 60,
            height: 60,
            borderRadius: '50%',
            backgroundColor: playing ? 'rgba(200,169,106,0.95)' : 'rgba(255,255,255,0.15)',
            border: '2px solid rgba(255,255,255,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(6px)',
          }}
        >
          {playing ? (
            /* Pause icon */
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            /* Play icon */
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white" style={{ marginLeft: 3 }}>
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </div>

        {/* Bottom info */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px 18px 18px' }}>
          <div style={{ fontFamily: '"Cormorant Garamond", Georgia, serif', fontSize: 20, fontWeight: 600, color: '#fff', marginBottom: 4, lineHeight: 1.2 }}>
            {video.title}
          </div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
            {video.venue}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="rgba(200,169,106,0.9)">
              <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
            </svg>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{video.views} views</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', text: "Hello! I'm Felix's assistant. Ask me anything about his music, performances, or how to book him." }
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const send = () => {
    const trimmed = input.trim()
    if (!trimmed) return
    setMessages(prev => [...prev, { role: 'user', text: trimmed }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages(prev => [...prev, { role: 'assistant', text: getChatResponse(trimmed) }])
    }, 1100 + Math.random() * 600)
  }

  return (
    <>
      {/* Chat window */}
      <div
        style={{
          position: 'fixed',
          bottom: 96,
          right: 24,
          width: 340,
          maxHeight: open ? 480 : 0,
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'all' : 'none',
          transition: 'max-height 0.4s ease, opacity 0.3s ease',
          zIndex: 200,
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#fff',
          border: '1px solid rgba(200,169,106,0.25)',
        }}
      >
        {/* Header */}
        <div style={{ background: '#111', padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          <div style={{ width: 38, height: 38, borderRadius: '50%', overflow: 'hidden', border: '2px solid #C8A96A' }}>
            <img src={portraitKing} alt="Felix" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
          </div>
          <div>
            <div style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 16, fontWeight: 600, color: '#fff' }}>Felix Shyne</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#4ade80', display: 'inline-block' }} />
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>Online</span>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontSize: 18, lineHeight: 1 }}
          >
            ×
          </button>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 16px 8px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {messages.map((msg, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
              <div
                style={{
                  maxWidth: '78%',
                  padding: '10px 14px',
                  borderRadius: msg.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  backgroundColor: msg.role === 'user' ? '#111' : '#F5F5F5',
                  color: msg.role === 'user' ? '#fff' : '#111',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13,
                  lineHeight: 1.55,
                }}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {typing && (
            <div style={{ display: 'flex', gap: 4, padding: '10px 14px', backgroundColor: '#F5F5F5', borderRadius: '18px 18px 18px 4px', width: 'fit-content' }}>
              {[0, 1, 2].map(i => (
                <span
                  key={i}
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    backgroundColor: '#C8A96A',
                    display: 'inline-block',
                    animation: 'bounce 1.2s infinite',
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggested prompts */}
        {messages.length === 1 && (
          <div style={{ padding: '0 16px 10px', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {['Book Felix', 'His music', 'Performances', 'His story'].map(prompt => (
              <button
                key={prompt}
                onClick={() => { setInput(prompt); }}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 11,
                  padding: '5px 12px',
                  borderRadius: 20,
                  border: '1px solid #C8A96A',
                  backgroundColor: 'transparent',
                  color: '#2B2B2B',
                  cursor: 'pointer',
                  letterSpacing: '0.04em',
                }}
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div style={{ padding: '10px 14px 14px', borderTop: '1px solid #f0f0f0', display: 'flex', gap: 8, flexShrink: 0 }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="Ask me anything..."
            style={{
              flex: 1,
              fontFamily: 'Inter, sans-serif',
              fontSize: 13,
              padding: '10px 14px',
              borderRadius: 24,
              border: '1px solid #e5e5e5',
              outline: 'none',
              backgroundColor: '#fafafa',
            }}
          />
          <button
            onClick={send}
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              backgroundColor: input.trim() ? '#111' : '#e5e5e5',
              border: 'none',
              cursor: input.trim() ? 'pointer' : 'default',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.2s',
              flexShrink: 0,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={input.trim() ? '#fff' : '#aaa'}>
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* FAB toggle button */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          width: 60,
          height: 60,
          borderRadius: '50%',
          backgroundColor: open ? '#2B2B2B' : '#111',
          border: '2px solid #C8A96A',
          cursor: 'pointer',
          zIndex: 200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 30px rgba(0,0,0,0.25)',
          transition: 'transform 0.3s ease, background 0.2s',
          transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
        }}
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#C8A96A">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#C8A96A">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
          </svg>
        )}
      </button>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-6px); }
        }
      `}</style>
    </>
  )
}

function GalleryItem({ src, alt }: { src: string; alt: string }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        borderRadius: 14,
        overflow: 'hidden',
        marginBottom: 16,
        breakInside: 'avoid',
        cursor: 'pointer',
        boxShadow: hovered ? '0 20px 50px rgba(200,169,106,0.2)' : '0 4px 20px rgba(0,0,0,0.4)',
        transition: 'box-shadow 0.4s ease',
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          display: 'block',
          objectFit: 'cover',
          transition: 'transform 0.6s ease',
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
        }}
      />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(to top, rgba(200,169,106,0.25) 0%, transparent 60%)',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.4s ease',
      }} />
      <div style={{
        position: 'absolute',
        bottom: 14,
        right: 14,
        width: 28,
        height: 28,
        border: '1.5px solid rgba(200,169,106,0.8)',
        borderRadius: 4,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <svg width="12" height="12" viewBox="0 0 24 24" stroke="#C8A96A" strokeWidth="2" fill="none">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-9 9M3 21l9-9" />
        </svg>
      </div>
    </div>
  )
}

// ─── Main App ────────────────────────────────────────────────────────────────

export default function App() {
  const [activeSection, setActiveSection] = useState('')
  const [quoteIndex, setQuoteIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => setQuoteIndex(i => (i + 1) % quotes.length), 4000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) })
      },
      { threshold: 0.4 }
    )
    document.querySelectorAll('section[id]').forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', color: '#111', backgroundColor: '#fff', overflowX: 'hidden' }}>
      <Nav activeSection={activeSection} />

      {/* ── HERO ── */}
      <section
        id="hero"
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          backgroundColor: '#0a0a0a',
        }}
      >
        {/* Background portrait */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <img
            src={portraitKing}
            alt="Felix Shyne"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', opacity: 0.45 }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.7) 100%)' }} />
          {/* Grain overlay */}
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.04,
            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")',
          }} />
        </div>

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '120px 24px 80px', maxWidth: 900, margin: '0 auto' }}>
          {/* Gold divider */}
          <div style={{ width: 60, height: 1, backgroundColor: '#C8A96A', margin: '0 auto 32px' }} />

          <h1 style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: 'clamp(56px, 10vw, 112px)',
            fontWeight: 300,
            color: '#fff',
            letterSpacing: '-0.02em',
            lineHeight: 0.95,
            margin: '0 0 28px',
          }}>
            Felix<br />
            <span style={{ fontStyle: 'italic', color: '#C8A96A' }}>Shyne</span>
          </h1>

          <div style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 13,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.55)',
            marginBottom: 44,
            lineHeight: 2.2,
          }}>
            Entrepreneur · Creative Visionary · Leader<br />Husband · Father
          </div>

          <p style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: 'clamp(18px, 2.5vw, 24px)',
            fontStyle: 'italic',
            color: 'rgba(255,255,255,0.75)',
            maxWidth: 600,
            margin: '0 auto 52px',
            lineHeight: 1.6,
          }}>
            "I believe true success is measured not only by what we build,<br />but by the lives we inspire."
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="#about"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 12,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#111',
                backgroundColor: '#C8A96A',
                padding: '16px 36px',
                borderRadius: 4,
                textDecoration: 'none',
                fontWeight: 600,
                transition: 'all 0.2s',
              }}
            >
              Meet Felix
            </a>
            <a
              href="#contact"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 12,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#fff',
                backgroundColor: 'transparent',
                padding: '16px 36px',
                borderRadius: 4,
                textDecoration: 'none',
                fontWeight: 500,
                border: '1px solid rgba(255,255,255,0.4)',
                transition: 'all 0.2s',
              }}
            >
              Connect
            </a>
          </div>

          {/* Scroll indicator */}
          <div style={{ marginTop: 72, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: 0.5 }}>
            <span style={{ fontFamily: 'Inter', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#fff' }}>Scroll</span>
            <div style={{ width: 1, height: 48, backgroundColor: '#C8A96A', animation: 'scrollDrop 2s infinite' }} />
          </div>
        </div>

        <style>{`
          @keyframes scrollDrop {
            0% { opacity: 0; transform: scaleY(0); transform-origin: top; }
            50% { opacity: 1; transform: scaleY(1); }
            100% { opacity: 0; transform: scaleY(1) translateY(10px); }
          }
        `}</style>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: 'clamp(80px, 10vw, 140px) clamp(24px, 6vw, 80px)', backgroundColor: '#fff', maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 80, alignItems: 'center' }}>
          {/* Portrait */}
          <div style={{ position: 'relative' }}>
            <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 40px 80px rgba(0,0,0,0.12)' }}>
              <img src={portraitKing} alt="Felix Shyne portrait" style={{ width: '100%', display: 'block', objectFit: 'cover' }} />
            </div>
            {/* Gold corner accent */}
            <div style={{ position: 'absolute', bottom: -16, right: -16, width: 80, height: 80, border: '2px solid #C8A96A', borderRadius: 8, zIndex: -1 }} />
          </div>

          {/* Text */}
          <div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C8A96A', marginBottom: 20 }}>
              The Man Behind The Name
            </div>
            <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 300, lineHeight: 1.1, marginBottom: 32, color: '#111' }}>
              Built by<br />
              <em style={{ color: '#2B2B2B' }}>vision,</em> driven<br />by purpose.
            </h2>

            <div style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 48, color: '#C8A96A', lineHeight: 0.5, marginBottom: 4 }}>"</div>
            <blockquote style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 22, fontStyle: 'italic', color: '#2B2B2B', lineHeight: 1.6, margin: '0 0 32px', paddingLeft: 20, borderLeft: '2px solid #C8A96A' }}>
              The greatest achievements in my life were never built in boardrooms. They were built in moments of quiet conviction.
            </blockquote>

            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.9, color: '#555', marginBottom: 20 }}>
              Felix Shyne is an entrepreneur, performing artist, and creative leader whose journey is defined by the relentless pursuit of excellence. Born with an innate gift for performance and a mind wired for business, Felix built his legacy at the intersection of artistry and enterprise.
            </p>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, lineHeight: 1.9, color: '#555', marginBottom: 32 }}>
              His story is one of intentional living — a man who chose depth over fame, character over convenience, and family over everything. As a husband, father, and community leader, Felix understands that true wealth is measured in the lives you transform.
            </p>

            <div style={{ width: 40, height: 1, backgroundColor: '#C8A96A' }} />
          </div>
        </div>
      </section>

      {/* ── PHILOSOPHY ── */}
      <section id="philosophy" style={{ backgroundColor: '#111', padding: 'clamp(80px, 10vw, 140px) clamp(24px, 6vw, 80px)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 80 }}>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C8A96A', marginBottom: 20 }}>Life Philosophy</div>
            <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 300, color: '#fff', margin: 0, lineHeight: 1.1 }}>
              The pillars that define<br /><em style={{ color: '#C8A96A' }}>everything.</em>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
            {philosophyValues.map((val, i) => (
              <PhilosophyCard key={i} val={val} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PERFORMANCES / VIDEO THUMBNAILS ── */}
      <section id="performances" style={{ padding: 'clamp(80px, 10vw, 140px) clamp(24px, 6vw, 80px)', backgroundColor: '#F5F5F5' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C8A96A', marginBottom: 20 }}>Live Performances</div>
            <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(40px, 6vw, 72px)', fontWeight: 300, color: '#111', margin: 0, lineHeight: 1.1 }}>
              Every stage.<br /><em>Every moment.</em>
            </h2>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#888', marginTop: 20, maxWidth: 500, margin: '20px auto 0' }}>
              From intimate acoustic sessions to grand galas — Felix Shyne commands every stage with presence and artistry.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
            {videos.map((v, i) => (
              <VideoThumbnail key={i} video={v} />
            ))}
          </div>
        </div>
      </section>

      {/* ── JOURNEY TIMELINE ── */}
      <section id="journey" style={{ padding: 'clamp(80px, 10vw, 140px) clamp(24px, 6vw, 80px)', backgroundColor: '#fff', overflowX: 'hidden' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ marginBottom: 64 }}>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C8A96A', marginBottom: 16 }}>The Journey</div>
            <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 300, color: '#111', margin: 0, lineHeight: 1.1 }}>
              Milestones that<br /><em>shaped the man.</em>
            </h2>
          </div>

          <div style={{ position: 'relative', paddingLeft: 24 }}>
            {/* Vertical gold line */}
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 1, backgroundColor: '#C8A96A', opacity: 0.3 }} />

            {timeline.map((item, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: 32, marginBottom: 48, paddingLeft: 24, position: 'relative' }}>
                {/* Dot */}
                <div style={{ position: 'absolute', left: -5, top: 6, width: 10, height: 10, borderRadius: '50%', backgroundColor: '#C8A96A' }} />
                <div style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 28, fontWeight: 600, color: '#C8A96A', lineHeight: 1 }}>{item.year}</div>
                <div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#111', marginBottom: 6 }}>{item.label}</div>
                  <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#777', lineHeight: 1.7 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTES CAROUSEL ── */}
      <section style={{ backgroundColor: '#0a0a0a', padding: 'clamp(80px, 10vw, 120px) 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C8A96A', marginBottom: 32 }}>Words To Live By</div>
        <div style={{ minHeight: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p
            key={quoteIndex}
            style={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: 'clamp(22px, 4vw, 42px)',
              fontStyle: 'italic',
              color: '#fff',
              maxWidth: 800,
              lineHeight: 1.4,
              margin: 0,
              animation: 'fadeQuote 0.6s ease',
            }}
          >
            {quotes[quoteIndex]}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 32 }}>
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setQuoteIndex(i)}
              style={{
                width: i === quoteIndex ? 24 : 8,
                height: 2,
                backgroundColor: i === quoteIndex ? '#C8A96A' : 'rgba(255,255,255,0.3)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s',
                borderRadius: 1,
                padding: 0,
              }}
            />
          ))}
        </div>
        <style>{`@keyframes fadeQuote { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
      </section>

      {/* ── FAMILY ── */}
      <section id="family" style={{ padding: 'clamp(80px, 10vw, 140px) clamp(24px, 6vw, 80px)', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div style={{ fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C8A96A', marginBottom: 16 }}>His Greatest Legacy</div>
            <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 300, color: '#111', margin: 0, lineHeight: 1.1 }}>
              The Greatest Legacy<br /><em style={{ color: '#C8A96A' }}>Is Family</em>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 40, alignItems: 'center' }}>
            <div>
              <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: '0 30px 70px rgba(0,0,0,0.1)' }}>
                <img src={familyPhoto} alt="Felix with family" style={{ width: '100%', display: 'block', objectFit: 'cover' }} />
              </div>
            </div>
            <div style={{ padding: '20px 0' }}>
              <div style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 56, color: '#C8A96A', lineHeight: 0.6, marginBottom: 12 }}>"</div>
              <blockquote style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(20px, 3vw, 28px)', fontStyle: 'italic', color: '#2B2B2B', lineHeight: 1.6, margin: '0 0 28px' }}>
                Every empire I build, every stage I command, every vision I pursue — it is all for them.
              </blockquote>
              <p style={{ fontFamily: 'Inter', fontSize: 15, lineHeight: 1.9, color: '#777', marginBottom: 24 }}>
                Behind every extraordinary man is an extraordinary family. Felix's devotion to his wife and children is not a chapter in his story — it is the story. Home is where his truest self lives.
              </p>
              <div style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 18, fontStyle: 'italic', color: '#C8A96A' }}>
                — Felix Shyne
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" style={{ padding: 'clamp(80px, 10vw, 140px) clamp(24px, 6vw, 80px)', backgroundColor: '#111' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C8A96A', marginBottom: 20 }}>Gallery</div>
            <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 300, color: '#fff', margin: 0, lineHeight: 1.1 }}>
              Moments of<br /><em style={{ color: '#C8A96A' }}>Distinction</em>
            </h2>
          </div>

          {/* Masonry-style grid using CSS columns */}
          <div style={{
            columns: 'auto 280px',
            columnGap: 16,
          }}>
            {[galleryImg1, galleryImg2, galleryImg3, galleryImg4].map((img, i) => (
              <GalleryItem key={i} src={img} alt={`Felix Shyne gallery ${i + 1}`} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: 'clamp(80px, 10vw, 140px) clamp(24px, 6vw, 80px)', backgroundColor: '#F5F5F5' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C8A96A', marginBottom: 20 }}>Get In Touch</div>
          <h2 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 'clamp(36px, 5vw, 58px)', fontWeight: 300, color: '#111', margin: '0 0 48px', lineHeight: 1.15 }}>
            Let's Create Something<br /><em>Meaningful</em>
          </h2>

          {submitted ? (
            <div style={{ padding: '48px', textAlign: 'center' }}>
              <div style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 32, color: '#C8A96A', marginBottom: 16 }}>Thank you.</div>
              <p style={{ fontFamily: 'Inter', fontSize: 15, color: '#777' }}>Your message has been received. Felix's team will be in touch shortly.</p>
            </div>
          ) : (
            <form
              onSubmit={e => { e.preventDefault(); setSubmitted(true) }}
              style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="grid-cols-contact">
                <input
                  placeholder="Your Name"
                  value={contactForm.name}
                  onChange={e => setContactForm(p => ({ ...p, name: e.target.value }))}
                  required
                  style={inputStyle}
                />
                <input
                  placeholder="Your Email"
                  type="email"
                  value={contactForm.email}
                  onChange={e => setContactForm(p => ({ ...p, email: e.target.value }))}
                  required
                  style={inputStyle}
                />
              </div>
              <textarea
                placeholder="Your Message"
                rows={5}
                value={contactForm.message}
                onChange={e => setContactForm(p => ({ ...p, message: e.target.value }))}
                required
                style={{ ...inputStyle, resize: 'vertical' }}
              />
              <button
                type="submit"
                style={{
                  fontFamily: 'Inter',
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#111',
                  backgroundColor: '#C8A96A',
                  border: 'none',
                  padding: '18px 48px',
                  borderRadius: 4,
                  cursor: 'pointer',
                  alignSelf: 'center',
                  transition: 'opacity 0.2s',
                }}
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ backgroundColor: '#111', padding: '48px clamp(24px, 6vw, 80px)', borderTop: '1px solid rgba(200,169,106,0.2)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center', justifyContent: 'space-between' }}>
          <img src={signatureLogo} alt="Felix Shyne" style={{ height: 36, objectFit: 'contain', filter: 'invert(1) brightness(10)' }} />
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
            {['About', 'Performances', 'Family', 'Contact'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{ fontFamily: 'Inter', fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>{l}</a>
            ))}
          </div>
          <div style={{ fontFamily: 'Inter', fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
            © {new Date().getFullYear()} Felix Shyne. All rights reserved.
          </div>
        </div>
      </footer>

      {/* ── CHATBOT ── */}
      <ChatBot />
    </div>
  )
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function PhilosophyCard({ val }: { val: { title: string; body: string } }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '40px 32px',
        borderRadius: 16,
        backgroundColor: hovered ? '#1a1a1a' : 'rgba(255,255,255,0.04)',
        border: `1px solid ${hovered ? '#C8A96A' : 'rgba(255,255,255,0.08)'}`,
        transition: 'all 0.3s ease',
        cursor: 'default',
      }}
    >
      <div style={{ width: 32, height: 1, backgroundColor: '#C8A96A', marginBottom: 28 }} />
      <h3 style={{ fontFamily: '"Cormorant Garamond", serif', fontSize: 28, fontWeight: 400, color: '#fff', margin: '0 0 14px', letterSpacing: '-0.01em' }}>{val.title}</h3>
      <p style={{ fontFamily: 'Inter', fontSize: 14, color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, margin: 0 }}>{val.body}</p>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  fontFamily: 'Inter, sans-serif',
  fontSize: 14,
  padding: '16px 20px',
  borderRadius: 8,
  border: '1px solid #e0e0e0',
  backgroundColor: '#fff',
  outline: 'none',
  color: '#111',
  width: '100%',
}
