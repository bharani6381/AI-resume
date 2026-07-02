import './App.css'

function App() {
  return (
    <div className="app">
      <header
        style={{
          textAlign: 'center',
          padding: '80px 20px',
        }}
      >
        <h1>🚀 AI Resume Builder</h1>

        <p
          style={{
            fontSize: '20px',
            marginTop: '15px',
            color: '#555',
          }}
        >
          Build ATS-Friendly Resumes with AI in Minutes.
        </p>

        <div style={{ marginTop: '30px' }}>
          <button
            style={{
              padding: '12px 24px',
              marginRight: '15px',
              fontSize: '16px',
              cursor: 'pointer',
            }}
          >
            Create Resume
          </button>

          <button
            style={{
              padding: '12px 24px',
              fontSize: '16px',
              cursor: 'pointer',
            }}
          >
            View Templates
          </button>
        </div>
      </header>
    </div>
  )
}

export default App