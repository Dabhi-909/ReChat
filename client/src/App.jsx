import Login from './pages/Login'
import Ragister from './pages/Register'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Ragister />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
