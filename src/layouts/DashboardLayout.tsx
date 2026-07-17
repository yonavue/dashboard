import { Outlet } from 'react-router-dom'
import { Menu } from 'lucide-react'

import Sidebar from '@/components/layout/Sidebar/Sidebar'
import { Button } from '@/components/ui/button'
import { useSidebar } from '@/hooks/useSidebar'

function DashboardLayout() {
  const {
    isCollapsed,
    isMobileOpen,
    toggleSidebar,
    openMobileSidebar,
    setIsMobileOpen,
  } = useSidebar()

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <Sidebar
          isCollapsed={isCollapsed}
          isMobileOpen={isMobileOpen}
          onToggleCollapse={toggleSidebar}
          onMobileOpenChange={setIsMobileOpen}
        />

        <div className="relative flex min-h-screen min-w-0 flex-1 flex-col">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={openMobileSidebar}
            aria-label="Abrir navegación"
            className="fixed top-4 left-4 z-30 rounded-xl border border-sidebar-border/70 bg-sidebar text-sidebar-foreground shadow-md md:hidden"
          >
            <Menu className="size-4" />
          </Button>

          <section className="flex-1 p-4 pt-20 sm:p-6 sm:pt-6">
            <Outlet />
          </section>
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout
