// PDF generation utility
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const generateInvoicePDF = (invoice, settings, contact) => {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text(settings.companyName || 'Company Name', 20, 20);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(settings.address || '', 20, 28);
  doc.text(settings.phone || '', 20, 33);
  doc.text(settings.email || '', 20, 38);
  
  // Invoice title
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('INVOICE', 150, 20);
  
  // Invoice details
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Invoice Number: ${invoice.number}`, 150, 30);
  doc.text(`Date: ${new Date(invoice.date).toLocaleDateString('en-US')}`, 150, 36);
  if (invoice.dueDate) {
    doc.text(`Due Date: ${new Date(invoice.dueDate).toLocaleDateString('en-US')}`, 150, 42);
  }
  
  // Customer details
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Customer:', 20, 60);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(contact?.name || '', 20, 68);
  doc.text(contact?.address || '', 20, 74);
  doc.text(`${contact?.zip || ''} ${contact?.city || ''}`, 20, 80);
  
  // Items table
  const tableData = invoice.items.map(item => [
    item.description,
    item.quantity.toString(),
    `${settings.currency} ${item.price.toFixed(2)}`,
    `${item.taxRate}%`,
    `${settings.currency} ${(item.quantity * item.price).toFixed(2)}`
  ]);
  
  doc.autoTable({
    startY: 95,
    head: [['Description', 'Qty', 'Price', 'Tax', 'Total']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [41, 128, 185] },
    styles: { fontSize: 10 }
  });
  
  // Totals
  const finalY = doc.lastAutoTable.finalY + 10;
  const subtotal = invoice.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  const tax = invoice.items.reduce((sum, item) => {
    const itemTotal = item.quantity * item.price;
    return sum + (itemTotal * item.taxRate / 100);
  }, 0);
  const total = subtotal + tax;
  
  doc.setFontSize(10);
  doc.text(`Subtotal: ${settings.currency} ${subtotal.toFixed(2)}`, 140, finalY);
  doc.text(`Tax: ${settings.currency} ${tax.toFixed(2)}`, 140, finalY + 6);
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(`Total: ${settings.currency} ${total.toFixed(2)}`, 140, finalY + 15);
  
  // Footer
  if (invoice.notes) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('Notes:', 20, finalY + 30);
    doc.text(invoice.notes, 20, finalY + 36);
  }
  
  return doc;
};

export const generateQuotePDF = (quote, settings, contact) => {
  const doc = new jsPDF();
  
  // Header
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text(settings.companyName || 'Company Name', 20, 20);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(settings.address || '', 20, 28);
  doc.text(settings.phone || '', 20, 33);
  doc.text(settings.email || '', 20, 38);
  
  // Quote title
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('QUOTE', 150, 20);
  
  // Quote details
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Quote Number: ${quote.number}`, 150, 30);
  doc.text(`Date: ${new Date(quote.date).toLocaleDateString('en-US')}`, 150, 36);
  if (quote.validUntil) {
    doc.text(`Valid Until: ${new Date(quote.validUntil).toLocaleDateString('en-US')}`, 150, 42);
  }
  
  // Customer details
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Customer:', 20, 60);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(contact?.name || '', 20, 68);
  doc.text(contact?.address || '', 20, 74);
  doc.text(`${contact?.zip || ''} ${contact?.city || ''}`, 20, 80);
  
  // Items table
  const tableData = quote.items.map(item => [
    item.description,
    item.quantity.toString(),
    `${settings.currency} ${item.price.toFixed(2)}`,
    `${item.taxRate}%`,
    `${settings.currency} ${(item.quantity * item.price).toFixed(2)}`
  ]);
  
  doc.autoTable({
    startY: 95,
    head: [['Description', 'Qty', 'Price', 'Tax', 'Total']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [52, 152, 219] },
    styles: { fontSize: 10 }
  });
  
  // Totals
  const finalY = doc.lastAutoTable.finalY + 10;
  const subtotal = quote.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  const tax = quote.items.reduce((sum, item) => {
    const itemTotal = item.quantity * item.price;
    return sum + (itemTotal * item.taxRate / 100);
  }, 0);
  const total = subtotal + tax;
  
  doc.setFontSize(10);
  doc.text(`Subtotal: ${settings.currency} ${subtotal.toFixed(2)}`, 140, finalY);
  doc.text(`Tax: ${settings.currency} ${tax.toFixed(2)}`, 140, finalY + 6);
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(`Total: ${settings.currency} ${total.toFixed(2)}`, 140, finalY + 15);
  
  // Footer
  if (quote.notes) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('Notes:', 20, finalY + 30);
    doc.text(quote.notes, 20, finalY + 36);
  }
  
  return doc;
};

export const downloadPDF = (doc, filename) => {
  doc.save(filename);
};

export const printPDF = (doc) => {
  doc.autoPrint();
  window.open(doc.output('bloburl'), '_blank');
};
