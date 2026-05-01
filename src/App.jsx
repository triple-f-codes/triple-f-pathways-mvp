import { useState } from 'react'
import sparksData from './data/sparks.json'
import SparkSelector from './components/SparkSelector'
import PathwayList from './components/PathwayList'
import './styles/theme.css'
import './App.css'

function App() {
  const [selectedSpark, setSelectedSpark] = useState(null)

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="brand">Triple F Pathways</h1>
        <p className="tagline">Helping families explore future paths with clarity and calm.</p>
      </header>

      <main className="app-main">
        {selectedSpark ? (
          <>
            <button
              className="back-btn"
              onClick={() => setSelectedSpark(null)}
            >
              ← Back to sparks
            </button>
            <PathwayList spark={selectedSpark} />
          </>
        ) : (
          <SparkSelector
            sparks={sparksData}
            onSelect={setSelectedSpark}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>© 2026 Triple F Pathways. Built for families.</p>
      </footer>
    </div>
  )
}

export default App