import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { sidebarWidths } from '@/hooks/useSidebar'

import SidebarContent from './SidebarContent'
import SidebarFooter from './SidebarFooter'
import SidebarHeader from './SidebarHeader'

type SidebarProps = {
  isCollapsed: boolean
  isMobileOpen: boolean
  onToggleCollapse: () => void
  onMobileOpenChange: (isOpen: boolean) => void
}

type SidebarShellProps = {
  isCollapsed: boolean
  onToggleCollapse: () => void
  onNavigate?: () => void
}

function SidebarShell({
  isCollapsed,
  onToggleCollapse,
  onNavigate,
}: SidebarShellProps) {
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <SidebarHeader isCollapsed={isCollapsed} onToggle={onToggleCollapse} />
      <Separator className="bg-sidebar-border/80" />
      <SidebarContent isCollapsed={isCollapsed} onNavigate={onNavigate} />
      <Separator className="bg-sidebar-border/80" />
      <div className="p-4">
        <SidebarFooter isCollapsed={isCollapsed} />
      </div>
    </div>
  )
}

function Sidebar({
  isCollapsed,
  isMobileOpen,
  onToggleCollapse,
  onMobileOpenChange,
}: SidebarProps) {
  return (
    <>
      <aside
        className={cn(
          'sticky top-0 hidden h-screen shrink-0 border-r border-sidebar-border/80 bg-sidebar transition-all duration-300 ease-in-out md:block',
        )}
        style={{
          width: isCollapsed ? sidebarWidths.collapsed : sidebarWidths.expanded,
        }}
      >
        <SidebarShell
          isCollapsed={isCollapsed}
          onToggleCollapse={onToggleCollapse}
        />
      </aside>

      <Sheet open={isMobileOpen} onOpenChange={onMobileOpenChange}>
        <SheetContent
          side="left"
          showCloseButton
          className="w-[280px] border-sidebar-border bg-sidebar p-0 text-sidebar-foreground sm:max-w-[280px]"
        >
          <SheetTitle className="sr-only">Navegación principal</SheetTitle>
          <SidebarShell
            isCollapsed={false}
            onToggleCollapse={onToggleCollapse}
            onNavigate={() => onMobileOpenChange(false)}
          />
        </SheetContent>
      </Sheet>
    </>
  )
}

export default Sidebar
