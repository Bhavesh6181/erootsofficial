import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { Toaster } from 'react-hot-toast'
import App from './App.tsx'
import './index.css'
import './styles/public-site.css'
import './styles/mobile.css'

// A previously cached page can reference chunks removed by a newer Slate build.
window.addEventListener('vite:preloadError', (event) => {
  try {
    const lastReload = Number(sessionStorage.getItem('eroots-chunk-reload') || 0)
    if (Date.now() - lastReload < 60000) return
    sessionStorage.setItem('eroots-chunk-reload', String(Date.now()))
    const url = new URL(window.location.href)
    url.searchParams.set('_build', String(Date.now()))
    event.preventDefault()
    window.location.replace(url.toString())
  } catch {
    // Leave the import error available to the application error boundary.
  }
})

class PageErrorBoundary extends React.Component<React.PropsWithChildren, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (this.state.failed) return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p>This page could not load. Please refresh to try again.</p>
        <button onClick={() => window.location.reload()}>Refresh page</button>
      </div>
    )
    return this.props.children
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PageErrorBoundary>
    <HelmetProvider>
      <BrowserRouter>
        <App />
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#4ade80',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </BrowserRouter>
    </HelmetProvider>
    </PageErrorBoundary>
  </React.StrictMode>,
)
