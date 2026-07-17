import { useState } from 'react'

export const sidebarWidths = {
  expanded: 280,
  collapsed: 72,
} as const

function useSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const toggleSidebar = () => {
    setIsCollapsed((currentValue) => !currentValue)
  }

  const openMobileSidebar = () => {
    setIsMobileOpen(true)
  }

  const closeMobileSidebar = () => {
    setIsMobileOpen(false)
  }

  return {
    isCollapsed,
    isMobileOpen,
    sidebarWidth: isCollapsed ? sidebarWidths.collapsed : sidebarWidths.expanded,
    toggleSidebar,
    setIsMobileOpen,
    openMobileSidebar,
    closeMobileSidebar,
  }
}

export { useSidebar }
