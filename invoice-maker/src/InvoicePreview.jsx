export function InvoicePreview({ invoice, total }) {
  return (
    <div className="invoice">
      <h2>{invoice.businessName}</h2>
      <p>Billed to: {invoice.customerName}</p>
      <p>Date: {invoice.date}</p>

      {invoice.items.map((item) => (
        <div className="item-row" key={item.id}>
          <span>{item.description}</span>
          <span>{item.quantity}</span>
          <span>{item.price}</span>
        </div>
      ))}

      <h2>Total: {total}</h2>
    </div>
  );
}
