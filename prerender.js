import { readFileSync, writeFileSync } from 'node:fs'
import { render } from './dist-server/entry-server.js'

const file = 'dist/index.html'
const html = readFileSync(file, 'utf-8')
const appHtml = render()

writeFileSync(
  file,
  html.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`)
)
console.log('Pre-rendering done')