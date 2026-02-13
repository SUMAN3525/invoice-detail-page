const Invoice = require('../models/Invoice');
const InvoiceLine = require('../models/InvoiceLine');
const Payment = require('../models/Payment');

// Get Invoice Details with line items and payments
exports.getInvoiceDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const invoice = await Invoice.findById(id);
    if (!invoice) {
      return res.status(404).json({ error: 'Invoice not found' });
    }

    const lineItems = await InvoiceLine.find({ invoiceId: id });
    const payments = await Payment.find({ invoiceId: id }).sort({ paymentDate: -1 });

    res.json({
      invoice,
      lineItems,
      payments,
      total: invoice.total,
      amountPaid: invoice.amountPaid,
      balanceDue: invoice.balanceDue
    });
  } catch (error) {
    console.error('Error fetching invoice:', error);
    res.status(500).json({ error: 'Failed to fetch invoice' });
  }
};

// Add Payment
exports.addPayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;

    // Validation
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Amount must be greater than 0' });
    }

    const invoice = await Invoice.findById(id);
    if (!invoice) {
      return res.status(404).json({ error: 'Invoice not found' });
    }

    // Business rule: Do NOT allow payment greater than balanceDue
    if (amount > invoice.balanceDue) {
      return res.status(400).json({ error: 'Payment amount cannot exceed balance due' });
    }

    // Create payment
    const payment = await Payment.create({
      invoiceId: id,
      amount
    });

    // Update invoice totals
    invoice.amountPaid += amount;
    invoice.balanceDue = invoice.total - invoice.amountPaid;

    // Business rule: If balanceDue becomes 0 → status = PAID
    if (invoice.balanceDue <= 0) {
      invoice.balanceDue = 0;
      invoice.status = 'PAID';
    }

    await invoice.save();

    // Fetch updated payments
    const payments = await Payment.find({ invoiceId: id }).sort({ paymentDate: -1 });

    res.status(201).json({
      message: 'Payment added successfully',
      payment,
      invoice: {
        ...invoice.toObject(),
        amountPaid: invoice.amountPaid,
        balanceDue: invoice.balanceDue,
        status: invoice.status
      },
      payments
    });
  } catch (error) {
    console.error('Error adding payment:', error);
    res.status(500).json({ error: 'Failed to add payment' });
  }
};

// Archive Invoice
exports.archiveInvoice = async (req, res) => {
  try {
    const { id } = req.params;

    const invoice = await Invoice.findByIdAndUpdate(
      id,
      { isArchived: true },
      { new: true }
    );

    if (!invoice) {
      return res.status(404).json({ error: 'Invoice not found' });
    }

    res.json({ message: 'Invoice archived successfully', invoice });
  } catch (error) {
    console.error('Error archiving invoice:', error);
    res.status(500).json({ error: 'Failed to archive invoice' });
  }
};

// Restore Invoice
exports.restoreInvoice = async (req, res) => {
  try {
    const { id } = req.params;

    const invoice = await Invoice.findByIdAndUpdate(
      id,
      { isArchived: false },
      { new: true }
    );

    if (!invoice) {
      return res.status(404).json({ error: 'Invoice not found' });
    }

    res.json({ message: 'Invoice restored successfully', invoice });
  } catch (error) {
    console.error('Error restoring invoice:', error);
    res.status(500).json({ error: 'Failed to restore invoice' });
  }
};
