import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type SidebarToggleProps = {
  isCollapsed: boolean
  onToggle: () => void
}

function SidebarToggle({ isCollapsed, onToggle }: SidebarToggleProps) {
  const Icon = isCollapsed ? PanelLeftOpen : PanelLeftClose

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={onToggle}
      aria-label={isCollapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
      className={cn(
        'size-9 rounded-xl border border-sidebar-border/70 bg-sidebar-accent/60 text-sidebar-foreground',
        'transition-all duration-300 ease-in-out hover:bg-sidebar-accent hover:text-sidebar-foreground',
      )}
    >
      <Icon className="size-4" />
    </Button>
  )
}

export default SidebarToggle
