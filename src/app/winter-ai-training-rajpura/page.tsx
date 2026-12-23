import type { Metadata } from 'next'
import {
  ArrowRight, BadgePercent, Bot, Briefcase, Calendar, CheckCircle2, Clock, Code2, Gift, Globe2, GraduationCap,
  MapPin, MessageCircle, Palette, Rocket, Smartphone, Sparkles, Trophy, Users, Wand2,
} from 'lucide-react'
import FaqAccordionClient from '@/components/ui/FaqAccordionClient'
import { existsSync } from 'node:fs'
import path from 'node:path'
import PayBox from './PayBox'
import GroupCalculator from './GroupCalculator'
import StickyBar from './StickyBar'
import {
  CONTACT, FAQS, FEE_PAISE, GROUP_FEE_PAISE, GROUP_MIN, PAYMENT_QR_PATH, PROGRAM, WA_ENQUIRY, rupees,
} from '@/data/winter-ai-training'
import { ORG_ID, SITE_URL, breadcrumb, faqPage, renderJsonLd } from '@/lib/jsonld'
import './training.css'

const URL = `${SITE_URL}${PROGRAM.path}`
const TITLE = '10-Day Winter AI Training in Rajpura (25 Dec – 3 Jan) | Miracle Websoft'
const DESCRIPTION =
  'Offline, hands-on AI training in Rajpura, Punjab for Class 5 onwards, college students, teachers and business owners. Learn ChatGPT, Claude & Gemini, create AI content and launch your own website. ₹1,500.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', locale: 'en_IN' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

/**
 * Real photos from the venue/classes go here (public/winter-ai/hero.jpg etc.).
 * Until the organizer supplies them, the hero shows an illustrated laptop mock-up
 * rather than stock photos of people who were never at the training.
 */
const HERO_PHOTO: { src: string; alt: string } | null = null

const differentiators = [
  { icon: Rocket, title: 'Live practical projects', desc: 'Every day you build something, not just take notes.' },
  { icon: Briefcase, title: 'Learn from industry experts', desc: 'Trainers who use these tools in real technology work.' },
  { icon: Bot, title: 'Popular AI tools, real tasks', desc: 'Use AI for homework, work, business and daily life.' },
  { icon: Palette, title: 'Create your own content', desc: 'Posters, banners, AI images and videos you made yourself.' },
  { icon: Globe2, title: 'Build & launch a website', desc: 'Your own website, live on the internet with a real domain.' },
  { icon: Sparkles, title: 'Future-ready skills', desc: 'Practical technology skills that stay useful after the course.' },
]

const modules = [
  {
    icon: Bot, n: '01', title: 'Artificial Intelligence Basics',
    points: ['Understand AI and its practical applications', 'Explore ChatGPT, Claude, Gemini and other AI tools', 'Learn effective prompting and responsible AI usage'],
  },
  {
    icon: Wand2, n: '02', title: 'AI Creative Skills',
    points: ['Create professional banners and posters', 'Generate AI images and videos', 'Edit videos using AI-powered tools'],
  },
  {
    icon: GraduationCap, n: '03', title: 'AI in Everyday Life',
    points: ['AI for education, productivity and business', 'Practical uses for students, teachers and shopkeepers'],
  },
  {
    icon: Code2, n: '04', title: 'Website & Software Development',
    points: ['Build websites and software using AI', 'Create functional projects through practical exercises'],
  },
  {
    icon: Globe2, n: '05', title: 'Launch Your Website',
    points: ['Deploy a website on a live server', 'Connect a real domain', 'Make your website accessible worldwide'],
  },
]

const audience = ['Class 5 onwards', 'College students', 'Teachers', 'Business owners', 'Shopkeepers', 'Complete beginners']

const jsonLd = renderJsonLd([
  {
    '@context': 'https://schema.org',
    '@type': 'EducationEvent',
    '@id': `${URL}#event`,
    name: `10-Day ${PROGRAM.name}, Rajpura`,
    description: DESCRIPTION,
    url: URL,
    startDate: PROGRAM.startDate,
    endDate: PROGRAM.endDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    inLanguage: 'en-IN',
    educationalLevel: 'Beginner',
    location: {
      '@type': 'Place',
      name: PROGRAM.venue.display,
      address: {
        '@type': 'PostalAddress',
        streetAddress: PROGRAM.venue.street,
        addressLocality: PROGRAM.venue.locality,
        addressRegion: PROGRAM.venue.region,
        addressCountry: PROGRAM.venue.country,
      },
    },
    organizer: { '@id': ORG_ID },
    offers: {
      '@type': 'Offer',
      price: FEE_PAISE / 100,
      priceCurrency: 'INR',
      availability: 'https://schema.org/LimitedAvailability',
      url: `${URL}#pay`,
    },
  },
  breadcrumb([
    { name: 'Home', url: '/' },
    { name: 'Winter AI Training, Rajpura', url: PROGRAM.path },
  ]),
  faqPage(FAQS),
])

export default function WinterAiTrainingPage() {
  const qrReady = existsSync(path.join(process.cwd(), 'public', PAYMENT_QR_PATH))

  return (
    <div className="wai">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      {/* Standalone promo page: header shows only the logo (no nav, search, "Book a call" or menu); the site footer stays. */}
      <style>{`.hdr-promo, .hdr nav[aria-label="Main"], .hdr .mw-container > div > div:last-child, .sticky-cta { display: none !important; }`}</style>

      {/* ─── HERO ───────────────────────────────────────────────────── */}
      <section className="wai-hero">
        <div className="wai-wrap wai-hero-grid">
          <div>
            <p className="wai-pill"><Sparkles size={14} aria-hidden="true" /> 10-Day Winter AI Training · Rajpura</p>
            <h1>
              This Winter, Don’t Just Learn AI. <span className="wai-hl">Build With AI!</span>
            </h1>
            <p className="wai-lead">
              Join Rajpura’s 10-Day Offline AI Training Program and work on real practical projects under the guidance of
              industry experts.
            </p>
            <ul className="wai-facts" aria-label="Program highlights">
              <li><Calendar size={18} aria-hidden="true" /><span><b>25 December – 3 January</b><small>10 days</small></span></li>
              <li><MapPin size={18} aria-hidden="true" /><span><b><a href={PROGRAM.venue.mapUrl} target="_blank" rel="noopener noreferrer">Offline in Rajpura</a></b><small>In-person training</small></span></li>
              <li><GraduationCap size={18} aria-hidden="true" /><span><b>Class 5th onwards</b><small>Students to business owners</small></span></li>
              <li><Clock size={18} aria-hidden="true" /><span><b>2-hour class daily</b><small>Flexible, 10 AM – 7 PM</small></span></li>
              <li className="is-price"><BadgePercent size={18} aria-hidden="true" /><span><b>Only {rupees(FEE_PAISE)}</b><small>per participant</small></span></li>
            </ul>
            <div className="wai-ctas">
              <a href="#pay" className="wai-btn wai-btn--primary">Scan &amp; Pay {rupees(FEE_PAISE)} <ArrowRight size={18} aria-hidden="true" /></a>
              <a href="#learn" className="wai-btn wai-btn--ghost">Explore What You’ll Learn</a>
            </div>
          </div>

          <div className="wai-hero-art" aria-hidden={HERO_PHOTO ? undefined : true}>
            {HERO_PHOTO ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={HERO_PHOTO.src} alt={HERO_PHOTO.alt} className="wai-hero-photo" />
            ) : (
              <div className="wai-laptop">
                <div className="wai-screen">
                  <div className="wai-bar"><i /><i /><i /><span>AI Studio · Day 4</span></div>
                  <div className="wai-chat">
                    <p className="me">Make a poster for our school science fair 🎨</p>
                    <p className="ai"><span className="wai-poster">SCIENCE FAIR<small>Class 8 · Rajpura</small></span></p>
                    <p className="me">Now build a website for it 🌐</p>
                    <p className="ai wai-typing"><span /><span /><span /></p>
                  </div>
                </div>
                <div className="wai-base" />
              </div>
            )}
            <div className="wai-float wai-float--a"><CheckCircle2 size={16} /> Website live!</div>
            <div className="wai-float wai-float--b"><Trophy size={16} /> Live AI Competition</div>
          </div>
        </div>
      </section>

      {/* ─── WHY DIFFERENT ──────────────────────────────────────────── */}
      <section className="wai-sec" id="why">
        <div className="wai-wrap">
          <div className="wai-head">
            <p className="wai-eyebrow">Why this program is different</p>
            <h2>Not just classroom theory. You build real things.</h2>
          </div>
          <ul className="wai-cards3">
            {differentiators.map(d => (
              <li key={d.title} className="wai-card wai-reveal">
                <span className="wai-ico"><d.icon size={22} aria-hidden="true" /></span>
                <h3>{d.title}</h3>
                <p>{d.desc}</p>
              </li>
            ))}
          </ul>
          <ul className="wai-chips" aria-label="Who can join">
            {audience.map(a => <li key={a}><CheckCircle2 size={15} aria-hidden="true" /> {a}</li>)}
          </ul>
        </div>
      </section>

      {/* ─── CURRICULUM ─────────────────────────────────────────────── */}
      <section className="wai-sec wai-sec--tint" id="learn">
        <div className="wai-wrap">
          <div className="wai-head">
            <p className="wai-eyebrow">What you will learn</p>
            <h2>From your first AI prompt to your own live website.</h2>
          </div>
          <ol className="wai-modules">
            {modules.map(m => (
              <li key={m.n} className="wai-module wai-reveal">
                <div className="wai-module-top">
                  <span className="wai-ico"><m.icon size={22} aria-hidden="true" /></span>
                  <span className="wai-num">{m.n}</span>
                </div>
                <h3>{m.title}</h3>
                <ul>
                  {m.points.map(p => <li key={p}><CheckCircle2 size={16} aria-hidden="true" /> {p}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── OFFERS ─────────────────────────────────────────────────── */}
      <section className="wai-sec" id="offers">
        <div className="wai-wrap">
          <div className="wai-head">
            <p className="wai-eyebrow">Special offers</p>
            <h2>Pay early. Come together. Save more.</h2>
          </div>
          <div className="wai-offers">
            <article className="wai-offer wai-offer--gold wai-reveal">
              <span className="wai-offer-badge"><Gift size={16} aria-hidden="true" /> Early Bird Offer</span>
              <p className="wai-offer-big">100% fee refund</p>
              <p>The <b>first 3 participants whose payment is verified</b> will receive a 100% fee refund.</p>
              <p className="wai-fine">
                Full offer terms and the refund process
                will be shared once confirmed by the organizer.
              </p>
              <a href="#pay" className="wai-btn wai-btn--dark">Scan &amp; Pay now <ArrowRight size={18} aria-hidden="true" /></a>
            </article>

            <article className="wai-offer wai-offer--blue wai-reveal">
              <span className="wai-offer-badge"><Users size={16} aria-hidden="true" /> Group Offer</span>
              <p className="wai-offer-big">20% off for {GROUP_MIN}+</p>
              <p>
                Regular fee <s>{rupees(FEE_PAISE)}</s> → <b>{rupees(GROUP_FEE_PAISE)}</b> per participant when {GROUP_MIN} or more
                join together.
              </p>
              <GroupCalculator />
              <p className="wai-fine">
                Applies only when the entire group is paid through one single payment. Individual or separate payments are not
                eligible for the group discount.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ─── COMPETITION + NO LAPTOP ────────────────────────────────── */}
      <section className="wai-sec wai-sec--ink">
        <div className="wai-wrap wai-split">
          <div className="wai-reveal">
            <span className="wai-ico wai-ico--yellow"><Trophy size={24} aria-hidden="true" /></span>
            <p className="wai-eyebrow">Live AI Competition</p>
            <h2>Show what you’ve built.</h2>
            <p>Participants put their new skills to the test in a live AI competition.</p>
            <ul className="wai-ticks">
              <li><CheckCircle2 size={18} aria-hidden="true" /> Live AI challenges</li>
              <li><CheckCircle2 size={18} aria-hidden="true" /> Practical project demonstrations</li>
              <li><CheckCircle2 size={18} aria-hidden="true" /> Exciting rewards for winners</li>
            </ul>
            <p className="wai-fine">Rewards will be decided and announced at the event.</p>
          </div>
          <div className="wai-reveal">
            <span className="wai-ico wai-ico--yellow"><Smartphone size={24} aria-hidden="true" /></span>
            <p className="wai-eyebrow">No laptop? No problem!</p>
            <h2>Learn on your smartphone.</h2>
            <p>
              Bring your own laptop if you have one. If you don’t, our trainers guide you on how to learn and use AI tools on
              your smartphone, so nobody is left out.
            </p>
          </div>
        </div>
      </section>

      {/* ─── SCAN & PAY ─────────────────────────────────────────────── */}
      <section className="wai-sec wai-sec--tint" id="pay">
        <div className="wai-wrap">
          <div className="wai-head">
            <p className="wai-eyebrow">Scan &amp; pay</p>
            <h2>Scan, pay and book your seat.</h2>
            <p>
              Choose the number of participants, scan the QR and pay the amount shown, then fill the details form. We confirm your seat once the payment is verified.
            </p>
          </div>
          <div className="wai-reg-grid">
            <PayBox qrReady={qrReady} />
            <ul className="wai-reg-facts">
              <li><Calendar size={18} aria-hidden="true" /><span><b>{PROGRAM.datesLabel}</b><small>{PROGRAM.days} days</small></span></li>
              <li><Clock size={18} aria-hidden="true" /><span><b>2 hours a day</b><small>Choose your slot between 10 AM and 7 PM</small></span></li>
              <li><MapPin size={18} aria-hidden="true" /><span><b><a href={PROGRAM.venue.mapUrl} target="_blank" rel="noopener noreferrer">{PROGRAM.venue.display}</a></b><small>100% offline, in-person</small></span></li>
              <li><BadgePercent size={18} aria-hidden="true" /><span><b>{rupees(FEE_PAISE)} per participant</b><small>{rupees(GROUP_FEE_PAISE)} each for groups of {GROUP_MIN}+</small></span></li>
              <li><MessageCircle size={18} aria-hidden="true" /><span><b><a href={WA_ENQUIRY} target="_blank" rel="noopener noreferrer">{CONTACT.waLabel}</a></b><small>WhatsApp messages only</small></span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* ─── FAQ ────────────────────────────────────────────────────── */}
      <section className="wai-sec" id="faq">
        <div className="wai-wrap wai-faq">
          <div className="wai-head">
            <p className="wai-eyebrow">FAQs</p>
            <h2>Questions parents ask us.</h2>
            <p>Can’t find your answer? <a href={WA_ENQUIRY} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>.</p>
          </div>
          <FaqAccordionClient faqs={FAQS} />
        </div>
      </section>

      {/* ─── FINAL CTA + CONTACT ────────────────────────────────────── */}
      <section className="wai-final">
        <div className="wai-wrap">
          <p className="wai-pill wai-pill--yellow">LIMITED SEATS — BOOK TODAY!</p>
          <h2>Learn AI. Create Real Projects. Become Future Ready.</h2>
          <div className="wai-ctas wai-ctas--center">
            <a href="#pay" className="wai-btn wai-btn--yellow">Scan &amp; Pay Now <ArrowRight size={18} aria-hidden="true" /></a>
            <a href={WA_ENQUIRY} target="_blank" rel="noopener noreferrer" className="wai-btn wai-btn--ghost-light">
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp us
            </a>
          </div>
          <address className="wai-contact">
            <span><b>Miracle Websoft</b></span>
            <a href={PROGRAM.venue.mapUrl} target="_blank" rel="noopener noreferrer"><MapPin size={16} aria-hidden="true" /> {PROGRAM.venue.display}</a>
            <a href={WA_ENQUIRY} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" /> WhatsApp (message only): {CONTACT.waLabel}</a>
          </address>
        </div>
      </section>

      <StickyBar whatsapp={WA_ENQUIRY} />
    </div>
  )
}
