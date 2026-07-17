import { RefreshCcw } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useRecordStatusController } from '@/controllers/users/useRecordStatusController'
import type { RecordStatus } from '@/models/users/record.types'

type RecordStatusToggleViewProps = {
  recordId: string
  initialStatus: RecordStatus
  compact?: boolean
}

function RecordStatusToggleView({
  recordId,
  initialStatus,
  compact = false,
}: RecordStatusToggleViewProps) {
  const { status, error, isUpdating, actionLabel, badgeClassName, toggleStatus } =
    useRecordStatusController({
      recordId,
      initialStatus,
    })

  return (
    <div className={compact ? 'space-y-2' : 'space-y-3'}>
      <div className={compact ? 'flex flex-wrap items-center gap-2' : 'flex flex-wrap items-center gap-3'}>
        <Badge
          variant="secondary"
          className={`${badgeClassName} uppercase tracking-[0.12em]`}
        >
          {status}
        </Badge>

        <Button
          type="button"
          variant="outline"
          size={compact ? 'sm' : 'default'}
          disabled={isUpdating}
          onClick={(event) => {
            event.stopPropagation()
            void toggleStatus()
          }}
          onKeyDown={(event) => {
            event.stopPropagation()
          }}
          className="border-[hsl(var(--table-border))] bg-[hsl(var(--table-header))] text-[hsl(var(--table-text))] hover:bg-[hsl(var(--table-row-hover))] hover:text-white"
        >
          {isUpdating ? <RefreshCcw className="animate-spin" /> : null}
          {isUpdating ? 'Actualizando...' : actionLabel}
        </Button>
      </div>

      {error ? (
        <p className="text-xs text-destructive">{error}</p>
      ) : null}
    </div>
  )
}

export default RecordStatusToggleView
