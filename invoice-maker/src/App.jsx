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

  return (
    <>
      <h1>Invoice Maker</h1>
      <ItemForm />
    </>
  );
}

export default App;
