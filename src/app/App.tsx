import { RouterProvider } from 'react-router-dom'

import { TooltipProvider } from '@/components/ui/tooltip'
import { router } from '@/routes/app-router'

function App() {
  return (
    <TooltipProvider delayDuration={120}>
      <RouterProvider router={router} />
    </TooltipProvider>
  )
}

export default App
