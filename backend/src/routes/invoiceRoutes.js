const express = require('express');
const router = express.Router();

const invoiceController = require('../controllers/invoiceController');

// Retrieve invoice details including line items and payments
router.get('/:id', invoiceController.getInvoiceDetails);

// Add a payment to an invoice
router.post('/:id/payments', invoiceController.addPayment);

// Archive an invoice
router.post('/archive/:id', invoiceController.archiveInvoice);

// Restore an invoice
router.post('/restore/:id', invoiceController.restoreInvoice);

module.exports = router;
