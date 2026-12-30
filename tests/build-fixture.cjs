// Load the actual distribution in an isolated test origin without a listening server.
const path = require('node:path')
const origin = 'https://atlas.test'
async function mount(page, directory = process.env.TEST_DIST || 'dist') {
  const root = path.resolve(directory)
  await page.route('**/*', (request) => {
    const url = new URL(request.request().url())
    const file = path.resolve(root, '.' + (url.pathname === '/' ? '/index.html' : url.pathname))
    if (url.origin !== origin || !file.startsWith(root + path.sep)) return request.abort()
    return request.fulfill({
      path: file,
      ...(file.endsWith('.webmanifest') ? { contentType: 'application/manifest+json' } : {}),
    })
  })
}
module.exports = { mount, origin }
