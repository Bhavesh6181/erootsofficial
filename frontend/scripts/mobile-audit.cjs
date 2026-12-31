// Run with Chrome's remote debugging enabled on port 9227 and Vite on 5173.
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
async function main() {
  const target = await (await fetch('http://localhost:9227/json/new?about:blank', { method: 'PUT' })).json()
  const socket = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject })
  let id = 0
  const pending = new Map()
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data)
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id)
      pending.delete(message.id)
      message.error ? reject(message.error) : resolve(message.result)
    }
  }
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const requestId = ++id
    pending.set(requestId, { resolve, reject })
    socket.send(JSON.stringify({ id: requestId, method, params }))
  })
  try {
    await send('Page.enable')
    const widths = process.env.AUDIT_WIDTH ? [Number(process.env.AUDIT_WIDTH)] : [320, 390, 768]
    const paths = process.env.AUDIT_PATH ? [process.env.AUDIT_PATH] : ['/', '/services', '/projects', '/store', '/about', '/contact', '/faq', '/login', '/cart', '/my-orders', '/admin']
    for (const width of widths) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: 844, deviceScaleFactor: 1, mobile: true })
      for (const path of paths) {
        await send('Page.navigate', { url: 'http://localhost:5173' + path })
        await sleep(900)
        const result = await send('Runtime.evaluate', {
          expression: `(() => {
            const width = document.documentElement.clientWidth;
            const overflow = [...document.querySelectorAll('body *')].filter(el => {
              const rect = el.getBoundingClientRect();
              return rect.width && rect.height && rect.right > width + 2 &&
                getComputedStyle(el).position !== 'fixed' && !el.closest('[hidden], dialog:not([open])');
            }).slice(0, 5).map(el => el.tagName + '.' + (typeof el.className === 'string' ? el.className.slice(0, 65) : 'svg'));
            return { width, scrollWidth: document.documentElement.scrollWidth, overflow };
          })()`, returnByValue: true
        })
        console.log(width, path, JSON.stringify(result.result.value))
        if (process.env.AUDIT_INTERACTIONS && path === '/') {
          for (const selector of ['.er-nav-toggle', '.er-nav-drawer .er-services-trigger', '.er-nav-drawer .er-services-division-toggle', '.er-nav-drawer .er-nav-toggle', '.social-dock button', '[aria-label="Open eBot chat"]']) {
            await send('Runtime.evaluate', { expression: `document.querySelector(${JSON.stringify(selector)})?.click()` })
            await sleep(300)
            const measurement = await send('Runtime.evaluate', {
              expression: `(() => {
                const dialog = document.querySelector('dialog[open]');
                const chat = document.querySelector('.er-chat-panel')?.getBoundingClientRect();
                return { scrollWidth: document.documentElement.scrollWidth,
                  dialog: dialog && { width: dialog.clientWidth, scrollWidth: dialog.scrollWidth },
                  chat: chat && { left: chat.left, right: chat.right, top: chat.top, bottom: chat.bottom } };
              })()`, returnByValue: true
            })
            console.log(selector, JSON.stringify(measurement.result.value))
          }
        }
      }
    }
  } finally {
    socket.close()
    await fetch('http://localhost:9227/json/close/' + target.id).catch(() => {})
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
