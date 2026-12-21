/**
 * Winter AI Training Program, Rajpura (25 Dec 2026 – 3 Jan 2027).
 *
 * Single source of truth for /winter-ai-training-rajpura. Every fact here came
 * from the organizer's brief. Do not add timings, seat counts, prizes, trainer
 * names or refund terms until the organizer confirms them.
 *
 * Registration flow (organizer's decision, 2026-12-21): no form and no payment
 * details on the website. Visitors tap "Register on WhatsApp"; the organizer
 * shares the UPI QR in the chat; after paying, the participant fills the
 * organizer's Google Form (REGISTRATION_FORM_URL). The organizer verifies each
 * payment manually and confirms the seat. The website never shows anyone as paid.
 */

export const PROGRAM = {
  name: 'Winter AI Training Program',
  path: '/winter-ai-training-rajpura',
  startDate: '2026-12-25',
  endDate: '2027-01-03',
  datesLabel: '25 December 2026 – 3 January 2027',
  datesShort: '25 Dec – 3 Jan',
  days: 10,
  mode: '100% offline, in-person',
  venue: {
    display: 'Gagan Chowk, Chaju Majri, Rajpura, Punjab',
    street: 'Gagan Chowk, Chaju Majri',
    locality: 'Rajpura',
    region: 'Punjab',
    country: 'IN',
  },
  eligibility: 'Class 5 onwards, college students, teachers, business owners, shopkeepers and beginners',
  trainer: 'Experienced technology industry experts',
  /** Organizer-confirmed 2026-12-21. */
  classLength: '2 hours a day',
  timingWindow: 'between 10 AM and 7 PM',
} as const

/** Organizer's Google Form, filled in after payment (given 2026-12-21). */
export const REGISTRATION_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScUz1p0HDsL8JnjHCNZn4A16ZKSqJAM_YR4Jr8dV69ei6065g/viewform'

export const CONTACT = {
  phoneHref: 'tel:+916239269736',
  phoneLabel: '+91 6239 269736',
  waNumber: '916239269736',
  website: 'miraclewebsoft.com',
} as const

// ─── Pricing (maths in paise so ₹1,599.20 is exact) ──────────────────────────
export const FEE_PAISE = 199_900
export const GROUP_DISCOUNT_PCT = 20
export const GROUP_MIN = 3
export const MAX_PARTICIPANTS = 30
export const GROUP_FEE_PAISE = (FEE_PAISE * (100 - GROUP_DISCOUNT_PCT)) / 100 // 159_920

export function perPersonPaise(count: number): number {
  return count >= GROUP_MIN ? GROUP_FEE_PAISE : FEE_PAISE
}

export function totalPaise(count: number): number {
  return perPersonPaise(count) * count
}

/** 159920 → "₹1,599.20"; 199900 → "₹1,999". */
export function rupees(paise: number): string {
  const whole = paise % 100 === 0
  return (
    '₹' +
    (paise / 100).toLocaleString('en-IN', {
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: 2,
    })
  )
}

export function waLink(text: string): string {
  return `https://wa.me/${CONTACT.waNumber}?text=${encodeURIComponent(text)}`
}

export const WA_ENQUIRY = waLink(
  'Hi Miracle Websoft, I have a question about the 10-Day Winter AI Training Program in Rajpura.',
)

/** Prefilled "register me" WhatsApp message. Participant details go in the Google Form after payment. */
export function waRegisterMessage(count: number): string {
  return waLink(
    [
      `Hi Miracle Websoft, I want to register ${count} participant${count > 1 ? 's' : ''} for the 10-Day Winter AI Training Program (total ${rupees(totalPaise(count))}). Please share the payment details.`,
      '',
      'Name: ',
      'Preferred class time (10 AM – 7 PM): ',
    ].join('\n'),
  )
}

// ─── FAQs (answers use only organizer-confirmed facts) ───────────────────────
export const FAQS = [
  {
    question: 'Is the training online or offline?',
    answer: `It is 100% offline, in-person training at ${PROGRAM.venue.display}. There are no online classes.`,
  },
  {
    question: 'What are the class timings?',
    answer:
      'Timings are flexible. Each class is 2 hours a day, and you can choose a slot that suits you between 10 AM and 7 PM. Tell us your preferred time when you register on WhatsApp.',
  },
  {
    question: 'How many days is the program and how long is each class?',
    answer: `The program runs for ${PROGRAM.days} days, from ${PROGRAM.datesLabel}, with a 2-hour class each day.`,
  },
  {
    question: 'Can a Class 5 student join?',
    answer:
      'Yes. The program is open from Class 5 onwards. For school students, please include a parent or guardian name in the registration form.',
  },
  {
    question: 'Do I need previous coding or computer experience?',
    answer:
      'No. The program is built for complete beginners. You learn AI tools and build projects step by step through practical exercises.',
  },
  {
    question: 'Is a laptop compulsory?',
    answer:
      'No. You can bring your own laptop if you have one. Participants without a laptop are guided on how to learn and use AI on their smartphones.',
  },
  {
    question: 'What should I bring?',
    answer:
      'Your laptop if you have one (with its charger), or your smartphone. Everything else is covered in class.',
  },
  {
    question: 'Who will conduct the training?',
    answer:
      'The training is conducted by experienced technology industry experts from Miracle Websoft, a technology company based in Rajpura.',
  },
  {
    question: 'Can teachers, shopkeepers and business owners join?',
    answer:
      'Yes. Teachers, business owners, shopkeepers, college students and complete beginners are all welcome. A part of the program covers AI for education, productivity and business.',
  },
  {
    question: 'What will I have made by the end?',
    answer:
      'Your own AI-made content such as banners, posters, images and videos, practical projects built with AI tools, and your own website deployed on a live server with a real domain.',
  },
  {
    question: 'What is the fee?',
    answer: `${rupees(FEE_PAISE)} per participant. Groups of ${GROUP_MIN} or more pay ${rupees(GROUP_FEE_PAISE)} per participant (20% off).`,
  },
  {
    question: 'How do I register and pay?',
    answer: `1) Tap “Register on WhatsApp” on this page or message ${CONTACT.phoneLabel}, and we send you the payment details in the chat. 2) Make the payment. 3) Fill in the registration form (linked on this page) with each participant’s details. Your seat is confirmed once we verify your payment.`,
  },
  {
    question: 'How does the 20% group discount work?',
    answer: `Register ${GROUP_MIN} or more participants together and the fee drops from ${rupees(FEE_PAISE)} to ${rupees(GROUP_FEE_PAISE)} per participant. The whole group must be paid in one single payment. Individual or separate payments are not eligible for the group discount.`,
  },
  {
    question: 'How does the first-three-participants refund offer work?',
    answer:
      'The first 3 successfully registered participants (payment made and verified) will receive a 100% refund of the registration fee. The full offer terms and the refund process will be shared once confirmed by the organizer.',
  },
  {
    question: 'Is there an AI competition?',
    answer:
      'Yes. Participants can take part in a live AI competition with AI challenges and project demonstrations. Rewards for winners will be decided and announced at the event.',
  },
  {
    question: 'Are seats limited?',
    answer: 'Yes, seats are limited, so we recommend registering early. Message us on WhatsApp to check availability.',
  },
]
