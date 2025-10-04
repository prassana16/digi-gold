import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900 flex flex-col items-center justify-center text-white">
      <div className="flex space-x-8 mb-8">
        <a href="https://vite.dev" target="_blank" className="hover:scale-110 transition-transform">
          <img src={viteLogo} className="logo w-24 h-24" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" className="hover:scale-110 transition-transform">
          <img src={reactLogo} className="logo react w-24 h-24" alt="React logo" />
        </a>
      </div>
      <h1 className="text-5xl font-bold mb-8 bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">
        Vite + React + Tailwind
      </h1>
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 shadow-2xl">
        <button 
          onClick={() => setCount((count) => count + 1)}
          className="bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-600 hover:to-violet-600 px-8 py-4 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        >
          count is {count}
        </button>
        <p className="mt-6 text-gray-300">
          Edit <code className="bg-gray-800 px-2 py-1 rounded text-yellow-300">src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="mt-8 text-gray-400 text-center max-w-md">
        Click on the Vite and React logos to learn more. This demo shows Tailwind CSS is working! 🎉
      </p>
    </div>
  )
}

export default App