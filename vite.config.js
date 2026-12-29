import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const projectRoot = fileURLToPath(new URL('.', import.meta.url))

function prerenderSsgPlugin() {
  let outDir = resolve(projectRoot, 'dist')
  let rootDir = projectRoot
  let isSsrBuild = false

  return {
    name: 'portfolio-ssg-prerender',
    apply: 'build',
    configResolved(config) {
      rootDir = config.root
      outDir = resolve(config.root, config.build.outDir)
      isSsrBuild = Boolean(config.build.ssr)
    },
    async closeBundle() {
      if (isSsrBuild) return

      const ssrOutDir = resolve(outDir, '.ssr')
      const entryServerPath = resolve(rootDir, 'src/entry-server.jsx')
      const htmlPath = resolve(outDir, 'index.html')

      try {
        await build({
          configFile: false,
          root: rootDir,
          plugins: [react()],
          logLevel: 'silent',
          build: {
            ssr: entryServerPath,
            outDir: ssrOutDir,
            emptyOutDir: true,
            write: true,
          },
        })

        const bundleFile = readdirSync(ssrOutDir).find(
          (name) => name.endsWith('.js') || name.endsWith('.mjs')
        )
        if (!bundleFile) {
          throw new Error('SSG SSR bundle was not generated.')
        }

        const ssrBundleUrl = pathToFileURL(resolve(ssrOutDir, bundleFile)).href
        const { render } = await import(`${ssrBundleUrl}?t=${Date.now()}`)
        const appHtml = render()

        if (!appHtml || !appHtml.includes('<h1')) {
          throw new Error('SSG prerender produced empty or invalid HTML.')
        }

        const template = readFileSync(htmlPath, 'utf8')
        const marker = '<div id="root"></div>'
        if (!template.includes(marker)) {
          throw new Error(`Could not find "${marker}" placeholder in ${htmlPath}.`)
        }

        const rendered = template.replace(marker, `<div id="root">${appHtml}</div>`)
        writeFileSync(htmlPath, rendered, 'utf8')
      } finally {
        rmSync(ssrOutDir, { recursive: true, force: true })
      }
    },
  }
}

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), prerenderSsgPlugin()],
  server: { port: 5173, open: true },
})
