const API_BASE_URL = 'http://localhost:5000/api';

export const getInvoiceDetails = async (invoiceId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/invoices/${invoiceId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch invoice details');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching invoice details:', error);
    throw error;
  }
};

export const addPayment = async (invoiceId, paymentData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/invoices/${invoiceId}/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(paymentData),
    });
    if (!response.ok) {
      throw new Error('Failed to add payment');
    }
    return await response.json();
  } catch (error) {
    console.error('Error adding payment:', error);
    throw error;
  }
};
