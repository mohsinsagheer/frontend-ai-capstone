import { useState } from 'react'
import Settings from './components/Settings'
import './App.css'

function App() {
  const [showSettings, setShowSettings] = useState(false)

  return (
    <div className="min-h-screen">
      <nav className="bg-white dark:bg-gray-800 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Frontend AI Capstone
              </h1>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
              >
                {showSettings ? 'Home' : 'Settings'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {showSettings ? (
        <Settings />
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Welcome to Your App
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Click the Settings button to configure your preferences
            </p>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Getting Started
              </h3>
              <ul className="text-left text-gray-600 dark:text-gray-400 space-y-2">
                <li>• Navigate to Settings to configure your profile</li>
                <li>• Set your username and email with validation</li>
                <li>• Choose your preferred theme and language</li>
                <li>• Enable or disable email notifications</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
