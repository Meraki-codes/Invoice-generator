import { useEffect, useState } from "react";
import { ItemForm } from "./ItemForm";
import { InvoicePreview } from "./InvoicePreview/InvoicePreview";
import "./App.css";

function App() {
  const [invoice, setInvoice] = useState(() => {
    const saved = localStorage.getItem("invoice");
    return saved
      ? JSON.parse(saved)
      : {
          businessName: "",
          customerName: "",
          date: "",
          items: [],
        };
  });

  useEffect(() => {
    localStorage.setItem("invoice", JSON.stringify(invoice));
  }, [invoice]);

  function addItem(newItem) {
    setInvoice({ ...invoice, items: [...invoice.items, newItem] });
  }

  const total = invoice.items.reduce((acc, curr) => {
    return acc + curr.quantity * curr.price;
  }, 0);

  function deleteItem(id) {
    setInvoice({
      ...invoice,
      items: invoice.items.filter((item) => item.id !== id),
    });
  }

  return (
    <div className="container">
      <h1 className="no-print">Invoice Maker</h1>
      <div className="card-container">
        <div className="form no-print">
          <input
            value={invoice.businessName}
            placeholder="Enter your business name"
            onChange={(event) => {
              setInvoice({ ...invoice, businessName: event.target.value });
            }}
          />
          <input
            value={invoice.customerName}
            placeholder="Enter your customer's name"
            onChange={(event) => {
              setInvoice({ ...invoice, customerName: event.target.value });
            }}
          />
          <input
            type="date"
            value={invoice.date}
            onChange={(event) => {
              setInvoice({ ...invoice, date: event.target.value });
            }}
          />

          <ItemForm addItem={addItem} />

          {invoice.items.map((item) => (
            <div className="item-row" key={item.id}>
              <span>{item.description}</span>
              <span>{item.quantity}</span>
              <span>{item.price}</span>
              <button
                className="delete-btn"
                onClick={() => deleteItem(item.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        <div className="preview-side">
          <InvoicePreview invoice={invoice} total={total} />
          <button className="no-print" onClick={() => window.print()}>
            Print Invoice
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
