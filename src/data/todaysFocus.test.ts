import { describe, expect, it } from 'vitest'
import { challengeForDate } from './todaysFocus'

describe('challengeForDate', () => {
  const list = ['a', 'b', 'c']

  it('is the same all day', () => {
    expect(challengeForDate(new Date(2026, 11, 20, 0, 1), list)).toBe(
      challengeForDate(new Date(2026, 11, 20, 23, 59), list),
    )
  })

  it('changes from one day to the next', () => {
    expect(challengeForDate(new Date(2026, 11, 20), list)).not.toBe(
      challengeForDate(new Date(2026, 11, 21), list),
    )
  })
})
