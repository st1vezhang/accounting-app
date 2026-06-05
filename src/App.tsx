import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Add from './pages/Add'
import Statistics from './pages/Statistics'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<Add />} />
        <Route path="/statistics" element={<Statistics />} />
      </Route>
    </Routes>
  )
}
