import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getInvoiceDetails, addPayment } from '../api/invoiceApi'
import PaymentModal from '../components/PaymentModal'
import '../styles/invoice.css'

const InvoiceDetails = () => {
  const { id } = useParams()
  const [invoice, setInvoice] = useState(null)
  const [lineItems, setLineItems] = useState([])
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const fetchInvoice = async () => {
    try {
      const data = await getInvoiceDetails(id)
      setInvoice(data.invoice)
      setLineItems(data.lineItems)
      setPayments(data.payments)
      setError(null)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch invoice')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchInvoice()
  }, [id])

  const handlePaymentSubmit = async (amount) => {
    try {
      const data = await addPayment(id, amount)
      setInvoice(data.invoice)
      setPayments(data.payments)
      setModalOpen(false)
      setSuccessMessage('Payment added successfully!')
      setTimeout(() => setSuccessMessage(''), 3000)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add payment')
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading invoice...</p>
      </div>
    )
  }

  if (error && !invoice) {
    return (
      <div className="error-container">
        <div className="error-message">{error}</div>
      </div>
    )
  }

  return (
    <div className="invoice-container">
      {successMessage && (
        <div className="success-banner">{successMessage}</div>
      )}

      {error && (
        <div className="error-banner">{error}</div>
      )}

      {/* Header Section */}
      <div className="invoice-header">
        <div className="header-left">
          <h1>Invoice</h1>
          <p className="invoice-number">{invoice?.invoiceNumber}</p>
        </div>
        <div className="header-right">
          <span className={`status-badge ${invoice?.status?.toLowerCase()}`}>
            {invoice?.status}
          </span>
          <button 
            className="btn btn-secondary print-btn"
            onClick={handlePrint}
            title="Print Invoice"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 6 2 18 2 18 9"></polyline>
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
              <rect x="6" y="14" width="12" height="8"></rect>
            </svg>
            Print
          </button>
        </div>
      </div>

      {/* Customer Info */}
      <div className="invoice-info">
        <div className="info-section">
          <h3>Bill To</h3>
          <p className="customer-name">{invoice?.customerName}</p>
        </div>
        <div className="info-section">
          <div className="info-row">
            <span className="label">Issue Date:</span>
            <span className="value">{formatDate(invoice?.issueDate)}</span>
          </div>
          <div className="info-row">
            <span className="label">Due Date:</span>
            <span className="value">{formatDate(invoice?.dueDate)}</span>
          </div>
        </div>
      </div>

      {/* Line Items Table */}
      <div className="line-items-section">
        <h3>Line Items</h3>
        <table className="line-items-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Quantity</th>
              <th>Unit Price</th>
              <th>Line Total</th>
            </tr>
          </thead>
          <tbody>
            {lineItems.map((item) => (
              <tr key={item._id}>
                <td>{item.description}</td>
                <td>{item.quantity}</td>
                <td>{formatCurrency(item.unitPrice)}</td>
                <td>{formatCurrency(item.lineTotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals Section */}
      <div className="totals-section">
        <div className="totals-row">
          <span className="label">Total:</span>
          <span className="value total">{formatCurrency(invoice?.total)}</span>
        </div>
        <div className="totals-row">
          <span className="label">Amount Paid:</span>
          <span className="value paid">{formatCurrency(invoice?.amountPaid)}</span>
        </div>
        <div className="totals-row balance">
          <span className="label">Balance Due:</span>
          <span className="value">{formatCurrency(invoice?.balanceDue)}</span>
        </div>
      </div>

      {/* Payments Section */}
      <div className="payments-section">
        <div className="payments-header">
          <h3>Payments</h3>
          {invoice?.balanceDue > 0 && (
            <button 
              className="btn btn-primary"
              onClick={() => setModalOpen(true)}
            >
              Add Payment
            </button>
          )}
        </div>
        
        {payments.length === 0 ? (
          <p className="no-payments">No payments recorded yet.</p>
        ) : (
          <table className="payments-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment._id}>
                  <td>{formatDate(payment.paymentDate)}</td>
                  <td>{formatCurrency(payment.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handlePaymentSubmit}
        balanceDue={invoice?.balanceDue}
      />
    </div>
  )
}

export default InvoiceDetails
