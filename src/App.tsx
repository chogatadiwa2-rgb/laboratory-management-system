import { useState } from 'react'
import { Button } from './components/Button'
import { ConfirmButton } from './components/ConfirmButton'

function App() {
  const [loading, setLoading] = useState(false)

  const handleClick = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center space-y-8 p-4">
      <h1 className="text-3xl font-bold text-gray-900">Laboratory Management System</h1>

      <div className="bg-white p-8 rounded-lg shadow-md space-y-4 w-full max-w-md">
        <h2 className="text-xl font-semibold text-gray-800">UX Component Demo</h2>
        <p className="text-gray-600">Testing accessible button states:</p>

        <div className="flex flex-col space-y-4">
          <Button onClick={handleClick} isLoading={loading}>
            {loading ? 'Processing...' : 'Click to Load'}
          </Button>

          <Button variant="secondary">
            Secondary Action
          </Button>

          <ConfirmButton
            variant="danger"
            onConfirm={() => alert('Deleted!')}
            confirmText="Click again to confirm"
          >
            Delete Item
          </ConfirmButton>

          <Button disabled>
            Disabled State
          </Button>
        </div>
      </div>
    </div>
  )
}

export default App
