interface DisclaimerProps {
  compact?: boolean
}

/** Independent-project disclaimer required by blueprint section 5. */
export function Disclaimer({ compact = false }: DisclaimerProps) {
  return (
    <p className={compact ? 'disclaimer disclaimer--compact' : 'disclaimer'}>
      HeartTeach is a free, independent project. It is not an official app of Jehovah&rsquo;s
      Witnesses and is not affiliated with or endorsed by JW.org or JW Library. For Bible
      teachings, always check the official resources on JW.org.
    </p>
  )
}
