import { useCallback, useMemo, useState } from 'react'
import { LoginPage } from './components/LoginPage'
import { firmIds, getFirmConfig, resolveFirmId } from './config/loadFirm'
import { useFirmTheme } from './hooks/useFirmTheme'

function App() {
  const [firmId, setFirmId] = useState(resolveFirmId)
  const firm = useMemo(() => getFirmConfig(firmId), [firmId])

  useFirmTheme(firm)

  const handleFirmChange = useCallback((nextId: string) => {
    setFirmId(nextId)
    const url = new URL(window.location.href)
    url.searchParams.set('firm', nextId)
    window.history.replaceState({}, '', url)
  }, [])

  return (
    <LoginPage
      firm={firm}
      firmIds={firmIds}
      showFirmSwitcher={import.meta.env.DEV}
      onFirmChange={handleFirmChange}
    />
  )
}

export default App
