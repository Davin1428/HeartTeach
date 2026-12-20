import { ShieldAlert } from 'lucide-react'

/**
 * Shown on screens whose scripture references or JW.org links have not all
 * been checked yet (blueprint section 5: never present unchecked citations as
 * verified).
 */
export function ReviewNotice() {
  return (
    <p className="notice notice--review" role="note">
      <ShieldAlert aria-hidden="true" size={20} />
      <span>
        <strong>Pending review.</strong> The scripture references and JW.org links here have not
        been checked yet. Please confirm them in JW Library or on JW.org.
      </span>
    </p>
  )
}
