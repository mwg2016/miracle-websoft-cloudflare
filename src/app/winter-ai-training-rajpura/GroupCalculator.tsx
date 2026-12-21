'use client'
import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { FEE_PAISE, MAX_PARTICIPANTS, GROUP_MIN, GROUP_FEE_PAISE, rupees } from '@/data/winter-ai-training'

/** Live total on the group-offer card. Mirrors the server-side price maths. */
export default function GroupCalculator() {
  const [n, setN] = useState(GROUP_MIN)
  const regular = FEE_PAISE * n
  const total = GROUP_FEE_PAISE * n
  return (
    <div className="wai-calc">
      <div className="wai-calc-row">
        <span id="wai-calc-l">Participants</span>
        <div className="wai-stepper" role="group" aria-labelledby="wai-calc-l">
          <button type="button" onClick={() => setN(v => Math.max(GROUP_MIN, v - 1))} disabled={n <= GROUP_MIN} aria-label="One fewer participant"><Minus size={16} /></button>
          <output aria-live="polite">{n}</output>
          <button type="button" onClick={() => setN(v => Math.min(MAX_PARTICIPANTS, v + 1))} disabled={n >= MAX_PARTICIPANTS} aria-label="One more participant"><Plus size={16} /></button>
        </div>
      </div>
      <div className="wai-calc-row"><span>Regular fee</span><s>{rupees(regular)}</s></div>
      <div className="wai-calc-row"><span>You save (20%)</span><span className="wai-save">{rupees(regular - total)}</span></div>
      <div className="wai-calc-row wai-calc-total"><span>Total payable</span><strong>{rupees(total)}</strong></div>
    </div>
  )
}
