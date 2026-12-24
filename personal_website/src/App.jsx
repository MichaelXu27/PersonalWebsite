import { useLayoutEffect, useRef } from 'react'
import { Routes, Route, NavLink, Navigate, useLocation, useNavigationType } from 'react-router-dom'
import StarfieldBackground from './components/StarfieldBackground.jsx'
import About from './pages/About.jsx'
import Links from './pages/Links.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import Experiences from './pages/Experiences.jsx'
// Blogs page is disabled for now — re-enable the import, NavLink, and Route below to restore it.
// import Blogs from './pages/Blogs.jsx'

function NavLinkClasses({ isActive }) {
  return `text-left rounded-lg px-3 py-2 text-sm transition-colors hover:text-white ${isActive ? 'text-white' : 'text-slate-400'
    }`
}

// <main> is the element that scrolls, and it stays mounted between pages, so its scroll
// position has to be reset by hand. New pages open at the top; Back and Forward return
// to where the visitor was.
function usePageScroll() {
  const mainRef = useRef(null)
  const positions = useRef({})
  const { key } = useLocation()
  const navigationType = useNavigationType()

  useLayoutEffect(() => {
    mainRef.current.scrollTop = navigationType === 'POP' ? (positions.current[key] ?? 0) : 0
  }, [key, navigationType])

  const onScroll = (event) => {
    positions.current[key] = event.currentTarget.scrollTop
  }

  return { ref: mainRef, onScroll }
}

function App() {
  const pageScroll = usePageScroll()

  return (
    <>
      <StarfieldBackground />
      <div className="relative z-10 grid h-screen overflow-hidden grid-rows-[1fr_auto]">
        <div className="flex min-h-0 min-w-0 flex-col md:flex-row">
          {/* Sidebar: top bar on mobile, left column on desktop */}
          <aside className="shrink-0 px-4 py-4 md:sticky md:top-0 md:h-full md:w-56 md:border-b-0 md:px-5 md:py-8">
            <div className="flex flex-col md:h-full md:flex-col justify-center items-center">
              <nav className="flex flex-row gap-1 md:flex-col">
                <NavLink to="/" className={NavLinkClasses}>
                  About
                </NavLink>
                <NavLink to="/experiences" className={NavLinkClasses}>
                  Experiences
                </NavLink>
                <NavLink to="/projects" className={NavLinkClasses}>
                  Projects
                </NavLink>
                {/* <NavLink to="/blogs" className={NavLinkClasses}>
                  Blogs
                </NavLink> */}
                <NavLink to="/links" className={NavLinkClasses}>
                  Links
                </NavLink>
              </nav>
            </div>
          </aside>

          {/* Main content, this is where i put the route pages */}
          <main {...pageScroll} className="min-h-0 min-w-0 flex-1 overflow-y-auto px-6 py-16 scrollbar-hide">
            <div className="max-w-3xl">
              <Routes>
                <Route path="/" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/experiences" element={<Experiences />} />
                <Route path="/projects/:projectId" element={<ProjectDetail />} />
                <Route path="/hobbies" element={<Navigate to="/" replace />} />
                {/* <Route path="/blogs" element={<Blogs />} /> */}
                <Route path="/blogs" element={<Navigate to="/" replace />} />
                <Route path="/links" element={<Links />} />
              </Routes>
            </div>
          </main>
        </div>
        <footer className="px-6 py-4 text-center text-sm text-slate-400">
          <p>&copy; Made by Michael Xu</p>
        </footer>
      </div>
    </>
  )
}

export default App
