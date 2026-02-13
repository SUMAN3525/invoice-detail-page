import { useState } from 'react'
import './PaymentModal.css'

const PaymentModal = ({ isOpen, onClose, onSubmit, balanceDue }) => {
  const [amount, setAmount] = useState('')
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0])
  const [error, setError] = useState('')

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const paymentAmount = parseFloat(amount)
    
    if (!paymentAmount || paymentAmount <= 0) {
      setError('Please enter a valid payment amount')
      return
    }

    if (paymentAmount > balanceDue) {
      setError('Payment amount cannot exceed the balance due')
      return
    }

    onSubmit({
      amount: paymentAmount,
      paymentDate: paymentDate
    })
    
    // Reset form
    setAmount('')
    setError('')
  }

  const handleChange = (e) => {
    setAmount(e.target.value)
    setError('')
  }

  const handleClose = () => {
    setAmount('')
    setError('')
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add Payment</h2>
          <button className="close-btn" onClick={handleClose}>&times;</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="amount">Payment Amount</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={handleChange}
              placeholder="Enter payment amount"
              step="0.01"
              min="0"
              max={balanceDue}
              required
            />
            <span className="balance-hint">
              Balance Due: ${balanceDue?.toFixed(2)}
            </span>
          </div>

          <div className="form-group">
            <label htmlFor="paymentDate">Payment Date</label>
            <input
              type="date"
              id="paymentDate"
              value={paymentDate}
              onChange={(e) => setPaymentDate(e.target.value)}
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Submit Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PaymentModal
