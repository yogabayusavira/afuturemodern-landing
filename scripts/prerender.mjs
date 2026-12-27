import express from 'express'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer'

const distPath = process.env.PRERENDER_DIST
  ? path.resolve(process.env.PRERENDER_DIST)
  : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const app = express()
app.use(express.static(distPath))
app.get('/{*splat}', (_req, res) => res.sendFile(path.join(distPath, 'index.html')))

const server = await new Promise((resolve) => {
  const listener = app.listen(0, '127.0.0.1', () => resolve(listener))
})

try {
  const { port } = server.address()
  const browser = await puppeteer.launch({
    headless: true,
    ...(process.env.PUPPETEER_EXECUTABLE_PATH ? { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH } : {}),
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  })
  try {
    for (const route of ['', 'about', 'work', 'governance']) {
      const page = await browser.newPage()
      await page.goto(`http://127.0.0.1:${port}/${route}`, { waitUntil: 'networkidle2' })
      await page.waitForSelector('main h1')
      if (route) await page.waitForFunction((expected) => document.querySelector('link[rel="canonical"]')?.getAttribute('href') === `https://afuturemodern.com/${expected}`, {}, route)
      await page.$$eval('.nav-store-decoration', (decorations) => decorations.forEach((decoration) => decoration.remove()))
      const html = (await page.content()).replace(/[ \t]+(?=\r?\n)/g, '')
      if ((route === '' || route === 'work') && !html.includes('Giver Marketing')) throw new Error(`Prerendered portfolio content is missing from /${route}`)
      if (route === 'governance' && !html.includes('id="canonization"')) throw new Error('Prerendered governance anchors are missing')
      const outputDir = path.join(distPath, route)
      await mkdir(outputDir, { recursive: true })
      await writeFile(path.join(outputDir, 'index.html'), `<!doctype html>\n${html}`)
      await page.close()
    }
  } finally {
    await browser.close()
  }
} finally {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()))
}
