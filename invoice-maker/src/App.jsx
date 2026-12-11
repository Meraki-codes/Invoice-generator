import { useState } from "react";
import { ItemForm } from "./ItemForm";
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
    <>
      <h1>Invoice Maker</h1>
      <ItemForm addItem={addItem} />

      {invoice.items.map((item) => (
        <div key={item.id}>
          <span>{item.description}</span>
          <span>{item.quantity}</span>
          <span>{item.price}</span>
          <button onClick={() => deleteItem(item.id)}>Delete</button>
        </div>
      ))}

      <h2>Total: {total}</h2>
    </>
  );
}

export default App;
