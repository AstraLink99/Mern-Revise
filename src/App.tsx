import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Onboarding from './pages/Onboarding'
import Home from './pages/Home'
import Search from './pages/Search'
import { TaskProvider } from './context/TaskContext'

function App() {
  return (
    <TaskProvider>
      <Router>
        <Routes>
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/home" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/" element={<Navigate to="/onboarding" replace />} />
        </Routes>
      </Router>
    </TaskProvider>
  )
}

export default App

