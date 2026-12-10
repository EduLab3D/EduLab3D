import { expect, test, type Page } from '@playwright/test'

const EXPERIMENTS = [
  { id: 'state-changes', title: 'Dial temperature and pressure' },
  { id: 'boyles-law', title: "Boyle's Law Piston" },
  { id: 'planet-orbits', title: 'Planet Orbit Sandbox' },
  { id: 'pendulum-playground', title: 'Pendulum Playground' },
  { id: 'refraction-lab', title: 'Light Refraction Tank' },
  { id: 'circuits-mini', title: 'Mini Circuit Builder' },
  { id: 'plate-tectonics', title: 'Plate Tectonics Slider' },
  { id: 'charles-law', title: "Charles's Law Piston" },
  { id: 'buoyancy-lab', title: 'Float or Sink: Buoyancy Lab' },
  { id: 'lens-lab', title: 'Convex Lens Image Lab' },
]

/** Set a range input the way a user drag does: native setter + input event. */
const setRange = async (page: Page, selector: string, value: number) => {
  await page.locator(selector).evaluate((element, nextValue) => {
    const input = element as HTMLInputElement
    const setter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value',
    )?.set
    setter?.call(input, String(nextValue))
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }, value)
}

const collectErrors = (page: Page) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  return errors
}

test.describe('catalogue', () => {
  test('lists every experiment with a working launch link', async ({ page }) => {
    await page.goto('/experiments')

    await expect(page.locator('.experiment-card')).toHaveCount(EXPERIMENTS.length)
    await expect(page.locator('.experiment-card__cta--disabled')).toHaveCount(0)

    const hrefs = await page
      .locator('.experiment-card__cta')
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')))
    expect(hrefs).toEqual(
      EXPERIMENTS.map((experiment) => `/experiments/${experiment.id}`),
    )
  })
})

test.describe('experiment routes', () => {
  for (const experiment of EXPERIMENTS) {
    test(`${experiment.id} renders its scene chrome without errors`, async ({ page }) => {
      const errors = collectErrors(page)

      await page.goto(`/experiments/${experiment.id}`)
      await expect(page.getByRole('heading', { level: 1 })).toContainText(
        experiment.title,
      )
      await expect(page.locator('.lab-panel, .glass-panel').first()).toBeVisible()
      await expect(page.locator('a[href="/experiments"]').first()).toBeVisible()

      expect(errors).toEqual([])
    })
  }
})

test.describe('experiment physics readouts', () => {
  test('water phase follows the saturation curve', async ({ page }) => {
    await page.goto('/experiments/state-changes')
    const sliders = page.locator('input[type=range]')
    await sliders.nth(0).evaluate((element, nextValue) => {
      const input = element as HTMLInputElement
      const setter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        'value',
      )?.set
      setter?.call(input, String(nextValue))
      input.dispatchEvent(new Event('input', { bubbles: true }))
    }, 140)
    await sliders.nth(1).evaluate((element, nextValue) => {
      const input = element as HTMLInputElement
      const setter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        'value',
      )?.set
      setter?.call(input, String(nextValue))
      input.dispatchEvent(new Event('input', { bubbles: true }))
    }, 3)
    const panel = page.locator('.glass-panel').first()
    await expect(panel).toContainText('Gas (Vapor)')
    await expect(panel).toContainText('134°C')
  })

  test('Boyle readout obeys P·V = constant', async ({ page }) => {
    await page.goto('/experiments/boyles-law')
    await setRange(page, '#boyle-piston', 7.5)
    const panel = page.locator('.lab-panel')
    await expect(panel).toContainText('2.00 atm')
    await expect(panel).toContainText('377 mL')
  })

  test('pendulum period depends on length, energy on mass', async ({ page }) => {
    await page.goto('/experiments/pendulum-playground')
    await setRange(page, '#pendulum-length', 2)
    await setRange(page, '#pendulum-mass', 5)
    const panel = page.locator('.lab-panel')
    await expect(panel).toContainText('2.84 s')
    await expect(panel).toContainText('49.05 J')
  })

  test('orbit period and speed follow Kepler', async ({ page }) => {
    await page.goto('/experiments/planet-orbits')
    await setRange(page, '#orbit-radius', 4)
    const panel = page.locator('.lab-panel')
    await expect(panel).toContainText('8.00 yr')
    await expect(panel).toContainText('14.9 km/s')
  })

  test('series circuit current and switch', async ({ page }) => {
    await page.goto('/experiments/circuits-mini')
    await setRange(page, '#circuit-voltage', 12)
    await page.getByRole('button', { name: '2', exact: true }).click()
    const panel = page.locator('.lab-panel')
    await expect(panel).toContainText('1.00 A')
    await expect(panel).toContainText('12.0 W')

    await page.getByRole('button', { name: 'Open', exact: true }).click()
    await expect(panel).toContainText('0.00 A')
  })

  test('plate motion accumulates over geological time', async ({ page }) => {
    await page.goto('/experiments/plate-tectonics')
    await setRange(page, '#tectonics-rate', 6)
    await setRange(page, '#tectonics-time', 10)
    const panel = page.locator('.lab-panel')
    await expect(panel).toContainText('300 km')

    await page.getByRole('button', { name: 'Transform', exact: true }).click()
    await expect(panel).toContainText('600 km')
  })

  test('Charles volume follows absolute temperature', async ({ page }) => {
    await page.goto('/experiments/charles-law')
    await setRange(page, '#charles-temperature', 100)
    const panel = page.locator('.lab-panel')
    await expect(panel).toContainText('410 mL')
    await expect(panel).toContainText('373 K')

    await setRange(page, '#charles-temperature', -50)
    await expect(panel).toContainText('245 mL')
  })

  test('buoyancy switches between floating and sinking', async ({ page }) => {
    await page.goto('/experiments/buoyancy-lab')
    const panel = page.locator('.lab-panel')
    await expect(panel).toContainText('Floats')

    await setRange(page, '#buoyancy-density', 2)
    await expect(panel).toContainText('Sinks')
    await expect(panel).toContainText('0.98 N')
  })

  test('convex lens flips from a real to a virtual image', async ({ page }) => {
    await page.goto('/experiments/lens-lab')
    const panel = page.locator('.lab-panel')
    await expect(panel).toContainText('15.0 cm')
    await expect(panel).toContainText('0.50×')
    await expect(panel).toContainText('Real, inverted')

    await setRange(page, '#lens-object', 5)
    await expect(panel).toContainText('10.0 cm')
    await expect(panel).toContainText('2.00×')
    await expect(panel).toContainText('Virtual, upright')
  })
})

test.describe('phone layout', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  for (const experiment of EXPERIMENTS) {
    test(`${experiment.id} docks its panel without horizontal scroll`, async ({ page }) => {
      await page.goto(`/experiments/${experiment.id}`)
      const panel = page.locator('.lab-panel, .glass-panel').first()
      await expect(panel).toBeVisible()

      const scrollWidth = await page.evaluate(
        () => document.documentElement.scrollWidth,
      )
      expect(scrollWidth).toBeLessThanOrEqual(390)
    })
  }
})
