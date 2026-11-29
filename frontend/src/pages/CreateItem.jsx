import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function CreateItem() {
  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await api.post("/items/", {
        item_name: itemName,
        description,
        quantity: Number(quantity),
      });
      navigate("/my-inventory");
    } catch (err) {
      setError(JSON.stringify(err.response?.data));
    }
  }

  return (
    <div className="container mt-4" style={{ maxWidth: 600 }}>
      <h2>New Item</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Name" value={itemName}
          onChange={e => setItemName(e.target.value)} />
        <textarea className="form-control mb-2" rows={4} placeholder="Description"
          value={description} onChange={e => setDescription(e.target.value)} />
        <input className="form-control mb-2" type="number" min="0" value={quantity}
          onChange={e => setQuantity(e.target.value)} />
        <button type="submit" className="btn btn-primary">Create</button>
      </form>
    </div>
  );
}