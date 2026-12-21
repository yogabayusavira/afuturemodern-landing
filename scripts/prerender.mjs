import express from 'express'
import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer'

const distPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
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
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  })
  try {
    const page = await browser.newPage()
    await page.goto(`http://127.0.0.1:${port}`, { waitUntil: 'networkidle2' })
    await page.waitForSelector('main h1')
    await page.$$eval('.nav-store-decoration', (decorations) => decorations.forEach((decoration) => decoration.remove()))
    const html = (await page.content()).replace(/[ \t]+(?=\r?\n)/g, '')
    if (!html.includes('Giver Marketing')) throw new Error('Prerendered portfolio content is missing')
    await writeFile(path.join(distPath, 'index.html'), `<!doctype html>\n${html}`)
  } finally {
    await browser.close()
  }
} finally {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()))
}
