import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { navigation } from '@/routes/navigation'

import SidebarItem from './SidebarItem'

type SidebarContentProps = {
  isCollapsed: boolean
  onNavigate?: () => void
}

function SidebarContent({ isCollapsed, onNavigate }: SidebarContentProps) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <ScrollArea className="min-h-0 flex-1 px-3 py-4">
        <div className="space-y-4">
          {navigation.map((section) => (
            <Collapsible key={section.title} open>
              <CollapsibleTrigger
                className={cn(
                  'mb-2 flex w-full items-center px-2 text-left text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground',
                  isCollapsed && 'sr-only',
                )}
              >
                {section.title}
              </CollapsibleTrigger>

              <CollapsibleContent className="space-y-1">
                {section.items.map((item) => (
                  <SidebarItem
                    key={item.href}
                    item={item}
                    isCollapsed={isCollapsed}
                    onNavigate={onNavigate}
                  />
                ))}
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}

export default SidebarContent
