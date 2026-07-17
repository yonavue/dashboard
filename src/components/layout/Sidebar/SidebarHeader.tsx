import { Sparkles } from 'lucide-react'

import { cn } from '@/lib/utils'

import SidebarToggle from './SidebarToggle'

type SidebarHeaderProps = {
  isCollapsed: boolean
  onToggle: () => void
}

function SidebarHeader({ isCollapsed, onToggle }: SidebarHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-3 p-4">
      <div
        className={cn(
          'flex min-w-0 items-center gap-3 transition-all duration-300 ease-in-out',
          isCollapsed && 'justify-center',
        )}
      >
        <div className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary ring-1 ring-primary/25">
          <Sparkles className="size-4" />
        </div>

        {!isCollapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-sidebar-foreground">
              Yonatan
            </p>
            <p className="truncate text-xs text-muted-foreground">Llanto Aquino</p>
          </div>
        )}
      </div>

      <div className={cn('hidden md:block', isCollapsed && 'mx-auto')}>
        <SidebarToggle isCollapsed={isCollapsed} onToggle={onToggle} />
      </div>
    </div>
  )
}

export default SidebarHeader
