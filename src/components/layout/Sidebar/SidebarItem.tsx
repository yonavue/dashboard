import type { ReactNode } from 'react'
import { matchPath, NavLink, useLocation } from 'react-router-dom'

import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import type { NavigationItem } from '@/routes/navigation'

type SidebarItemLinkProps = {
  item: NavigationItem
  isCollapsed: boolean
  onNavigate?: () => void
}

function SidebarItemLink({ item, isCollapsed, onNavigate }: SidebarItemLinkProps) {
  const Icon = item.icon
  const location = useLocation()
  const isActive = item.isActive
    ? item.isActive(location.pathname)
    : (item.matchPaths ?? [{ path: item.href, end: item.end }]).some((matchConfig) =>
        matchPath(
          {
            path: matchConfig.path,
            end: matchConfig.end ?? true,
          },
          location.pathname,
        ),
      )

  return (
    <NavLink
      to={item.href}
      onClick={onNavigate}
      aria-label={item.title}
      className={cn(
        'group flex h-11 items-center rounded-2xl border border-transparent px-3 text-sm font-medium',
        'transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring/60',
        'hover:bg-sidebar-accent hover:text-sidebar-foreground',
        isCollapsed ? 'justify-center px-0' : 'gap-3',
        isActive &&
          'border-primary/20 bg-primary text-primary-foreground shadow-md shadow-primary/20 hover:bg-primary/90 hover:text-primary-foreground',
      )}
    >
      <Icon className={cn('size-4 shrink-0', isActive && 'text-primary-foreground')} />
      {!isCollapsed && <span className="truncate">{item.title}</span>}
    </NavLink>
  )
}

type SidebarItemProps = SidebarItemLinkProps

function SidebarItem({ item, isCollapsed, onNavigate }: SidebarItemProps) {
  const link = (
    <SidebarItemLink
      item={item}
      isCollapsed={isCollapsed}
      onNavigate={onNavigate}
    />
  )

  if (!isCollapsed) {
    return link
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{link as ReactNode}</TooltipTrigger>
      <TooltipContent side="right" sideOffset={12}>
        {item.title}
      </TooltipContent>
    </Tooltip>
  )
}

export default SidebarItem
