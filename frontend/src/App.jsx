import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import InvoiceDetails from './pages/InvoiceDetails'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/invoices/:id" element={<InvoiceDetails />} />
      </Routes>
    </div>
  )
}

export default App
