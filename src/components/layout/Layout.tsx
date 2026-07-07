import { NavLink, Outlet } from 'react-router-dom'
import { Activity, BarChart3, CircleHelp, LayoutGrid, ListTodo, Sparkles, Users } from 'lucide-react'
import { motion } from 'framer-motion'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { to: '/leads', label: 'Lead Management', icon: Users },
  { to: '/kanban', label: 'Kanban Board', icon: ListTodo },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/insights', label: 'Product Insights', icon: Sparkles },
  { to: '/about', label: 'About', icon: CircleHelp },
]

export function Layout() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(74,222,128,0.12),_transparent_28%),linear-gradient(135deg,_#f8fafc,_#f1f5f9)] text-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
        <aside className="border-b border-slate-200/80 bg-white/70 px-4 py-5 backdrop-blur lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r lg:px-6">
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-2xl bg-slate-950 p-2 text-white">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-semibold">CareFlow AI</p>
              <p className="text-sm text-slate-500">Clinic Lead Management</p>
            </div>
          </div>
          <nav className="space-y-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-slate-950 text-white shadow-lg' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'}`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="text-sm font-semibold text-emerald-900">Live operating pulse</p>
            <p className="mt-1 text-sm text-emerald-700">92% of teams are following up within SLA.</p>
          </div>
        </aside>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  )
}
