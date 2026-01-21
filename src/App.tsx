import { useState } from 'react'
import { Button } from './components/Button'

function TrashIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    </svg>
  )
}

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

          <Button
            variant="danger"
            onClick={() => alert('Deleted!')}
            icon={<TrashIcon />}
          >
            Delete Item
          </Button>

          <Button disabled>
            Disabled State
          </Button>
        </div>
      </div>
    </div>
  )
}

export default App
