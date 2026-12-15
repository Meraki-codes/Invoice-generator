import "./InvoicePreview.css";

export function InvoicePreview({ invoice, total }) {
  return (
    <div className="invoice">
      <h2>{invoice.businessName}</h2>
      <p>Billed to: {invoice.customerName}</p>
      <p>
        Date:{" "}
        {invoice.date && new Date(invoice.date).toLocaleDateString("en-GB")}
      </p>

      {invoice.items.map((item) => (
        <div className="item-row" key={item.id}>
          <span>{item.description}</span>
          <span>{item.quantity}</span>
          <span>{item.price.toLocaleString()}</span>
        </div>
      ))}

      <h2>Total: {total.toLocaleString()}</h2>
    </div>
  );
}
