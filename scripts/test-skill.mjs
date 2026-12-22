import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import * as playwright from 'playwright'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const skill = read('skills/zumly/SKILL.md')
assert.match(skill, /^---\r?\nname: zumly\r?\ndescription: .+/)
for (const dir of ['.agents', '.claude']) {
  assert.equal(read(dir + '/skills/zumly/SKILL.md'), skill)
}
assert.match(read('skills/zumly/agents/openai.yaml'), /default_prompt: .*\$zumly\b/)
assert.ok(read('docs/agents.html').includes('href="zumly-skill.txt" download'))

const html = text => text.match(/```html\r?\n(<!doctype html>[\s\S]*?)```/)[1]
const example = html(skill)
const quickStart = html(read('docs/llms.txt'))
assert.ok(read('docs/llms-full.txt').includes(quickStart))

// Run the published examples offline, serving only the expected CDN assets from dist.
const cdn = 'https://unpkg.com/zumly@' + JSON.parse(read('package.json')).version + '/dist/'
for (const engine of (process.env.BROWSERS || 'chromium').split(',').map(s => s.trim())) {
  const browser = await playwright[engine].launch()
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 680 }, reducedMotion: 'reduce' })
    const errors = []
    page.setDefaultTimeout(5000)
    page.on('pageerror', error => errors.push(error.message))
    await page.route('**/*', route => {
      const file = ['zumly.css', 'zumly.js'].find(name => route.request().url() === cdn + name)
      if (!file) return route.abort()
      return route.fulfill({ path: fileURLToPath(new URL('../dist/' + file, import.meta.url)) })
    })
    for (const markup of [example, quickStart]) {
      await page.setContent(markup)
      const trigger = page.locator('#app > .is-current-view .zoom-me')
      const destination = await trigger.getAttribute('data-to')
      await trigger.press('Enter')
      await page.waitForFunction(name =>
        document.activeElement.closest('.is-current-view')?.dataset.viewName === name, destination)
      await page.keyboard.press('ArrowLeft')
      await page.waitForSelector('#app > .is-current-view .zoom-me:focus')
      // Each snippet creates its own application and window globals.
      await page.goto('about:blank')
    }
    assert.deepEqual(errors, [])
    console.log(engine + ': zumly skill examples passed')
  } finally {
    await browser.close()
  }
}
