function loadPaymentData() {
    // This would typically fetch from an API
    // For now, we'll use sample data
    const payments = [
        { id: 1, member: 'John Doe', amount: 100, status: 'Paid', method: 'Credit Card', date: '2023-04-15' },
        { id: 2, member: 'Rebecca Miano', amount: 75, status: 'Pending', method: 'PayPal', date: '2023-04-16' },
        { id: 3, member: 'William Ruto', amount: 120, status: 'Paid', method: 'Bank Transfer', date: '2023-04-17' },
        // Add more sample payments here
    ];
    
    renderPaymentData(payments);
}

function renderPaymentData(paymentsToRender) {
    const paymentTable = document.querySelector('.payment-table');
    paymentTable.innerHTML = ''; // Clear existing payments
    
    paymentsToRender.forEach(payment => {
        const paymentRow = createPaymentRow(payment);
        paymentTable.appendChild(paymentRow);
    });
}

function createPaymentRow(payment) {
    const row = document.createElement('tr');
    row.dataset.paymentId = payment.id;
    row.innerHTML = `
        <td class="member-info">${payment.member}</td>
        <td class="amount">${payment.amount}</td>
        <td class="status-badge ${payment.status.toLowerCase()}">${payment.status}</td>
        <td class="method">${payment.method}</td>
        <td class="date">${payment.date}</td>
        <td class="actions">
            <button class="btn-view">View</button>
            <button class="btn-print-receipt">Print Receipt</button>
            <button class="btn-export-payment">Export</button>
        </td>
    `;
    return row;
}

function viewPaymentDetails(paymentId) {
    // TODO: Implement payment details modal
    console.log(`Viewing details for payment ${paymentId}`);
}

function printReceipt(paymentId) {
    // TODO: Implement receipt printing
    console.log(`Printing receipt for payment ${paymentId}`);
    // This would typically open a new window with a formatted receipt
    window.open(`/receipts/${paymentId}`, '_blank');
}

function printAllReceipts() {
    // TODO: Implement bulk receipt printing
    console.log('Printing all receipts');
    // This would typically open a new window with all receipts
    window.open('/receipts/all', '_blank');
}

function exportPayment(paymentId) {
    // TODO: Implement single payment export
    console.log(`Exporting payment ${paymentId}`);
    // This would typically trigger a download of the payment data
    window.location.href = `/export/payment/${paymentId}`;
}

function exportPayments() {
    // TODO: Implement bulk payment export
    console.log('Exporting all payments');
    // This would typically trigger a download of all payment data
    window.location.href = '/export/payments';
}

