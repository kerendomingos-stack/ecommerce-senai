import Home from './pages/Home'
import FeedPage from './pages/FeedPage'
import CreateFeed from './pages/CreateFeed'
import EditFeed from './pages/EditFeed'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/feed/novo" element={<CreateFeed />} />
        <Route path="/feed/:id/editar" element={<EditFeed />} />
        <Route path="/feed/:id" element={<FeedPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
