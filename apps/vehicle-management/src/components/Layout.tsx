import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Car, LayoutDashboard, Users, LogOut, ClipboardList } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/dashboard', label: '儀表板', icon: LayoutDashboard, adminOnly: false },
  { to: '/vehicles', label: '車輛管理', icon: Car, adminOnly: false },
  { to: '/employees', label: '員工管理', icon: Users, adminOnly: true },
  { to: '/audit-log', label: '稽核紀錄', icon: ClipboardList, adminOnly: true },
]

export function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const visibleItems = navItems.filter(item => !item.adminOnly || user?.role === 'admin')

  return (
    <div className="flex h-screen bg-muted/30">
      {/* Sidebar */}
      <aside className="w-60 shrink-0 flex flex-col bg-background border-r">
        {/* Brand */}
        <div className="p-4 border-b">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 shadow-sm">
              <Car className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight">車輛管理系統</p>
              <p className="text-[10px] text-muted-foreground">Fleet Management</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-0.5">
          <p className="px-3 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
            主選單
          </p>
          {visibleItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
                  isActive
                    ? 'bg-gradient-to-r from-blue-500/15 to-violet-500/10 text-foreground border border-blue-500/20'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground border border-transparent'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <div className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-md transition-all duration-150',
                    isActive
                      ? 'bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-sm shadow-blue-500/30'
                      : 'bg-muted text-muted-foreground'
                  )}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  {label}
                  {isActive && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-500" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User info + Logout */}
        <div className="p-3 border-t">
          <div className="flex items-center gap-3 rounded-lg bg-muted/60 px-3 py-2.5 mb-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-violet-500 text-white text-xs font-bold">
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{user?.username}</p>
              <p className="text-[11px] text-muted-foreground">
                {user?.role === 'admin' ? '管理者' : '一般使用者'}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-2.5 text-muted-foreground hover:text-destructive hover:bg-destructive/5 text-xs"
            onClick={handleLogout}
          >
            <LogOut className="h-3.5 w-3.5" />
            登出
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6 min-h-full">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
