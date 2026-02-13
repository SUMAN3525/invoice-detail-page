import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  const [invoiceId, setInvoiceId] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (invoiceId.trim()) {
      // Navigate to the invoice details page
      window.location.href = `/invoices/${invoiceId}`
    }
  }

  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Invoice Management System</h1>
        <p>Welcome to the Invoice Management System</p>
        
        <form onSubmit={handleSubmit} className="invoice-search-form">
          <label htmlFor="invoiceId">Enter Invoice ID:</label>
          <div className="search-input-group">
            <input
              type="text"
              id="invoiceId"
              value={invoiceId}
              onChange={(e) => setInvoiceId(e.target.value)}
              placeholder="Enter invoice ID"
              required
            />
            <button type="submit" className="btn btn-primary">
              View Invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Home
