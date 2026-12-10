import { useState } from "react";

export function ItemForm() {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  return (
    <>
      <input
        placeholder="Describe your invoice"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      <input
        placeholder="Input a quantity"
        value={quantity}
        onChange={(event) => setQuantity(event.target.value)}
      />
      <input
        placeholder="Input a price"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
      />
      <button>Add Item</button>
    </>
  );
}
