import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

function linkClassName({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white'
    : 'rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100'
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <span className="text-lg font-bold">Каталог товаров</span>
        <div className="flex gap-2">
          <NavLink to="/" end className={linkClassName}>
            Каталог
          </NavLink>
          <NavLink to="/favorites" className={linkClassName}>
            Избранное ({favoritesCount})
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
