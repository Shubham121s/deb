import type React from "react"
import DocumentEditor from "./components/editor/DocumentEditor"

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Tailwind Test - Should be blue if working */}
      <div className="bg-blue-500 text-white p-4 m-4 rounded-lg shadow-lg">
        <h2 className="text-xl font-bold">✅ Tailwind Test</h2>
        <p className="mt-2">If you can see this blue box with white text, Tailwind is working!</p>
      </div>

      {/* Red Test */}
      <div className="bg-red-500 text-white p-4 m-4 rounded-lg shadow-lg">
        <h2 className="text-xl font-bold">🔴 Red Test</h2>
        <p className="mt-2">This should be red if Tailwind is working!</p>
      </div>

      {/* Green Test */}
      <div className="bg-green-500 text-white p-4 m-4 rounded-lg shadow-lg">
        <h2 className="text-xl font-bold">🟢 Green Test</h2>
        <p className="mt-2">This should be green if Tailwind is working!</p>
      </div>

      <DocumentEditor />
    </div>
  )
}

export default App



