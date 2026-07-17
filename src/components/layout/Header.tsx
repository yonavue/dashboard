import { Menu } from 'lucide-react'
import { matchPath, useLocation } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { navigationItems } from '@/routes/navigation'

type HeaderProps = {
  onOpenMobileSidebar: () => void
}

function Header({ onOpenMobileSidebar }: HeaderProps) {
  const location = useLocation()

  const currentItem = navigationItems.find((item) =>
    item.isActive
      ? item.isActive(location.pathname)
      : (item.matchPaths ?? [{ path: item.href, end: item.end }]).some((matchConfig) =>
          matchPath(
            {
              path: matchConfig.path,
              end: matchConfig.end ?? true,
            },
            location.pathname,
          ),
        ),
  )

  return (
    <header
      className={cn(
        'sticky top-0 z-30 border-b border-sidebar-border/70 bg-background/85 backdrop-blur-xl',
      )}
    >
      <div className="flex h-20 items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onOpenMobileSidebar}
            aria-label="Abrir navegación"
            className="rounded-xl border border-sidebar-border/70 bg-sidebar-accent/40 text-sidebar-foreground md:hidden"
          >
            <Menu className="size-4" />
          </Button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
              <p className="truncate text-sm font-semibold text-foreground">
                Legendaryum
              </p>
            </div>
            <p className="truncate text-xs text-muted-foreground">Yonatan</p>
          </div>
        </div>

        <div className="min-w-0 text-right">
          <p className="truncate text-sm font-semibold text-foreground">
            {currentItem?.title ?? 'Dashboard'}
          </p>
          <p className="truncate text-xs text-muted-foreground">{location.pathname}</p>
        </div>
      </div>
    </header>
  )
}

export default Header
