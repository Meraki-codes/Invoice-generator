import { useState } from "react";
import { ItemForm } from "./ItemForm";
import { InvoicePreview } from "./InvoicePreview/InvoicePreview";
import "./App.css";

function App() {
  const [invoice, setInvoice] = useState({
    businessName: "",
    customerName: "",
    date: "",
    items: [],
  });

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
      <h1>Invoice Maker</h1>
      <div className="card-container">
        <div className="form">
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

        <InvoicePreview invoice={invoice} total={total} />
      </div>
    </div>
  );
}

export default App;
