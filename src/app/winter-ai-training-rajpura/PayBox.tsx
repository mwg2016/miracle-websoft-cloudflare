'use client'
import { useState } from 'react'
import { ClipboardList, Clock, MessageCircle, Minus, Plus, QrCode } from 'lucide-react'
import {
  DETAILS_FORM_URL, FEE_PAISE, GROUP_MIN, MAX_PARTICIPANTS, PAYMENT_QR_PATH, WA_ENQUIRY,
  perPersonPaise, rupees, totalPaise,
} from '@/data/winter-ai-training'
import { trackLead } from '@/lib/analytics'

/** Scan the UPI QR and pay, then fill the details form. `qrReady` = the QR image exists in /public. */
export default function PayBox({ qrReady }: { qrReady: boolean }) {
  const [n, setN] = useState(1)
  const per = perPersonPaise(n)
  const total = totalPaise(n)
  const saving = FEE_PAISE * n - total

  return (
    <div className="wai-reg">
      <div className="wai-calc">
        <div className="wai-calc-row">
          <span id="wai-pay-l">Participants</span>
          <div className="wai-stepper" role="group" aria-labelledby="wai-pay-l">
            <button type="button" onClick={() => setN(v => Math.max(1, v - 1))} disabled={n <= 1} aria-label="One fewer participant"><Minus size={16} /></button>
            <output aria-live="polite">{n}</output>
            <button type="button" onClick={() => setN(v => Math.min(MAX_PARTICIPANTS, v + 1))} disabled={n >= MAX_PARTICIPANTS} aria-label="One more participant"><Plus size={16} /></button>
          </div>
        </div>
        <div className="wai-calc-row"><span>Fee per participant</span><span>{rupees(per)}{n >= GROUP_MIN && <em className="wai-tag">20% off</em>}</span></div>
        {saving > 0 && <div className="wai-calc-row"><span>You save</span><span className="wai-save">{rupees(saving)}</span></div>}
        <div className="wai-calc-row wai-calc-total" aria-live="polite"><span>Amount to pay</span><strong>{rupees(total)}</strong></div>
      </div>
      {n > 1 && n < GROUP_MIN && (
        <p className="wai-hint">Add {GROUP_MIN - n} more participant{GROUP_MIN - n > 1 ? 's' : ''} to get the 20% group discount.</p>
      )}
      {n >= GROUP_MIN && <p className="wai-hint">Group discount applies only when the whole group is paid in one single payment.</p>}

      {qrReady ? (
        <figure className="wai-qr">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={PAYMENT_QR_PATH} alt="UPI payment QR code (UPI ID: preet120715-2@oksbi)" width={562} height={596} />
          <figcaption>Scan with any UPI app and pay <strong>{rupees(total)}</strong></figcaption>
        </figure>
      ) : (
        <div className="wai-qr wai-qr--soon">
          <QrCode size={44} aria-hidden="true" />
          <p>Payment QR coming soon. WhatsApp us to book your seat now.</p>
        </div>
      )}

      <p className="wai-reg-time"><Clock size={16} aria-hidden="true" /> 2-hour class daily · choose your time between 10 AM and 7 PM</p>

      <ol className="wai-steps">
        <li><span className="wai-step-n">1</span><span><b>Scan the QR</b> and pay {rupees(total)}.</span></li>
        <li><span className="wai-step-n">2</span><span><b>Fill the details form</b> for each participant.</span></li>
      </ol>

      <a
        className="wai-btn wai-btn--primary wai-btn--block"
        href={DETAILS_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackLead('lead_form_submit', { form: 'winter-ai-training', service: 'Winter AI Training', value: total / 100, currency: 'INR' })}
      >
        <ClipboardList size={18} aria-hidden="true" /> Paid? Fill the details form
      </a>
      <a className="wai-btn wai-btn--ghost wai-btn--block wai-form-btn" href={WA_ENQUIRY} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={18} aria-hidden="true" /> Questions? WhatsApp us
      </a>
      <p className="wai-hint wai-center">Your seat is confirmed once your payment is verified.</p>
    </div>
  )
}
