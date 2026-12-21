'use client'
import { useState } from 'react'
import { ClipboardList, Clock, MessageCircle, Minus, Plus } from 'lucide-react'
import { FEE_PAISE, GROUP_MIN, MAX_PARTICIPANTS, REGISTRATION_FORM_URL, perPersonPaise, rupees, totalPaise, waRegisterMessage } from '@/data/winter-ai-training'
import { trackLead } from '@/lib/analytics'

/** Registration = a prefilled WhatsApp message. Payment details are shared in the chat, never on the page. */
export default function RegisterBox() {
  const [n, setN] = useState(1)
  const per = perPersonPaise(n)
  const total = totalPaise(n)
  const saving = FEE_PAISE * n - total

  return (
    <div className="wai-reg">
      <div className="wai-calc">
        <div className="wai-calc-row">
          <span id="wai-reg-l">Participants</span>
          <div className="wai-stepper" role="group" aria-labelledby="wai-reg-l">
            <button type="button" onClick={() => setN(v => Math.max(1, v - 1))} disabled={n <= 1} aria-label="One fewer participant"><Minus size={16} /></button>
            <output aria-live="polite">{n}</output>
            <button type="button" onClick={() => setN(v => Math.min(MAX_PARTICIPANTS, v + 1))} disabled={n >= MAX_PARTICIPANTS} aria-label="One more participant"><Plus size={16} /></button>
          </div>
        </div>
        <div className="wai-calc-row"><span>Fee per participant</span><span>{rupees(per)}{n >= GROUP_MIN && <em className="wai-tag">20% off</em>}</span></div>
        {saving > 0 && <div className="wai-calc-row"><span>You save</span><span className="wai-save">{rupees(saving)}</span></div>}
        <div className="wai-calc-row wai-calc-total" aria-live="polite"><span>Total</span><strong>{rupees(total)}</strong></div>
      </div>
      {n > 1 && n < GROUP_MIN && (
        <p className="wai-hint">Add {GROUP_MIN - n} more participant{GROUP_MIN - n > 1 ? 's' : ''} to unlock the 20% group discount.</p>
      )}
      {n >= GROUP_MIN && <p className="wai-hint">Group discount applies only when the whole group is paid in one single payment.</p>}

      <p className="wai-reg-time"><Clock size={16} aria-hidden="true" /> 2-hour class daily · choose your time between 10 AM and 7 PM</p>

      <ol className="wai-steps">
        <li><span className="wai-step-n">1</span><span><b>Message us on WhatsApp</b> to get the payment details.</span></li>
        <li><span className="wai-step-n">2</span><span><b>Make the payment</b> of {rupees(total)}.</span></li>
        <li><span className="wai-step-n">3</span><span><b>Fill the registration form</b> with each participant’s details.</span></li>
      </ol>

      <a
        className="wai-btn wai-btn--wa wai-btn--block"
        href={waRegisterMessage(n)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackLead('lead_form_submit', { form: 'winter-ai-training', service: 'Winter AI Training', value: total / 100, currency: 'INR' })}
      >
        <MessageCircle size={20} aria-hidden="true" /> Register on WhatsApp
      </a>
      <a className="wai-btn wai-btn--ghost wai-btn--block wai-form-btn" href={REGISTRATION_FORM_URL} target="_blank" rel="noopener noreferrer">
        <ClipboardList size={18} aria-hidden="true" /> Paid already? Fill the registration form
      </a>
      <p className="wai-hint wai-center">Your seat is confirmed once your payment is verified.</p>
    </div>
  )
}
