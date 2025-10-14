import { useMemo, useState } from 'react'
import { getFlagIcon } from './utils/flagIcons'
import './App.css'

function App() {
  const [code, setCode] = useState('US')
  const normalizedCode = code.trim().toUpperCase()
  const Flag = useMemo(() => getFlagIcon(code), [code])
  const examples = ['US', 'GB', 'IT', 'BR', 'DE', 'XK', 'GB-ENG']

  return (
    <>
      <h1>Flag Lookup</h1>
      <p>Type a country (or subdivision) code to render the matching flag.</p>
      <div className="card">
        <label htmlFor="flag-code">Country code</label>
        <input
          id="flag-code"
          value={code}
          onChange={(event) => setCode(event.target.value.toUpperCase())}
          placeholder="e.g. US"
        />
        <div className="flag-preview">
          {Flag ? (
            <Flag size={96} aria-label={`Flag for ${normalizedCode}`} />
          ) : (
            <span>No flag found for {normalizedCode || '…'}</span>
          )}
        </div>
      </div>
      <p>Try one of these examples:</p>
      <div className="examples">
        {examples.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => setCode(example)}
          >
            {example}
          </button>
        ))}
      </div>
    </>
  )
}

export default App
