import '@testing-library/jest-dom/vitest'

import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// jsdom does not implement scrolling; the router restores scroll on every navigation.
window.scrollTo = () => {}

afterEach(() => {
  cleanup()
})
