import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import AddJob from './pages/AddJob.jsx'
import Applications from './pages/Applications.jsx'
import Dashboard from './pages/Dashboard.jsx'
import NotFound from './pages/NotFound.jsx'

function getRoute() {
  const hash = window.location.hash.slice(1) || '/'
  const url = new URL(hash, window.location.origin)
  const editMatch = url.pathname.match(/^\/applications\/([^/]+)\/edit$/)

  if (editMatch) {
    return { name: 'add', editingId: decodeURIComponent(editMatch[1]) }
  }
  if (url.pathname === '/' || url.pathname === '') return { name: 'dashboard' }
  if (url.pathname === '/applications') return { name: 'applications' }
  if (url.pathname === '/add') return { name: 'add', editingId: url.searchParams.get('id') }

  return { name: 'notFound' }
}

function App() {
  const [route, setRoute] = useState(getRoute)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    function updateRoute() {
      setRoute(getRoute())
    }

    window.addEventListener('hashchange', updateRoute)
    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])

  let page
  if (route.name === 'dashboard') page = <Dashboard />
  else if (route.name === 'applications') page = <Applications />
  else if (route.name === 'add') {
    page = (
      <AddJob
        key={route.editingId || 'new'}
        editingId={route.editingId}
        onSuccess={setNotice}
      />
    )
  }
  else page = <NotFound />

  return (
    <div className="app-shell">
      <Navbar activeRoute={route.name} />
      {notice && (
        <div className="toast-message" role="status">
          <span>{notice}</span>
          <button type="button" aria-label="Dismiss notification" onClick={() => setNotice('')}>×</button>
        </div>
      )}
      <div className="app-body">
        <Sidebar activeRoute={route.name} />
        <main className="app-content">{page}</main>
      </div>
    </div>
  )
}

export default App
