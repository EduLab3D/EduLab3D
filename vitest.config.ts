import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    // Unit tests live next to the code; the Playwright suite has its own runner.
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
  },
})
