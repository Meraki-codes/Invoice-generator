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
  console.log(invoice.items);
  return (
    <>
      <h1>Invoice Maker</h1>
      <ItemForm addItem={addItem} />
    </>
  );
}

export default App;
