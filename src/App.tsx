
import './App.css'
import Header from './Header.tsx'
import TaskBoard from './TaskBoard'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="welcome-section">
          <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
          <h2>Make today count.</h2>
          <p>Organize your work, one task at a time.</p>
        </div>

        <TaskBoard />
      </main>
    </div>
  )
}

export default App
