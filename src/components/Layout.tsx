import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center gap-0.5 px-4 py-2 text-xs transition-colors ${
      isActive ? 'text-blue-600' : 'text-gray-500'
    }`

  return (
    <div className="mx-auto flex min-h-screen max-w-lg flex-col bg-white">
      <main className="flex-1 overflow-auto px-4 pb-20 pt-4">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-1/2 w-full max-w-lg -translate-x-1/2 border-t border-gray-100 bg-white">
        <div className="flex justify-around py-2">
          <NavLink to="/" end className={linkClass}>
            <span className="text-lg">📋</span>
            <span>记录</span>
          </NavLink>
          <NavLink to="/add" className={linkClass}>
            <span className="text-lg">✏️</span>
            <span>记一笔</span>
          </NavLink>
          <NavLink to="/statistics" className={linkClass}>
            <span className="text-lg">📊</span>
            <span>统计</span>
          </NavLink>
        </div>
      </nav>
    </div>
  )
}
