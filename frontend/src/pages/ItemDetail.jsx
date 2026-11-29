import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";

export default function ItemDetail() {
  const { id } = useParams();
  const { userId } = useAuth();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(0);

  useEffect(() => {
    api.get(`/items/${id}/`).then(res => {
      setItem(res.data);
      setItemName(res.data.item_name);
      setDescription(res.data.description);
      setQuantity(res.data.quantity);
    });
  }, [id]);

  if (!item) return <p>Loading...</p>;

  const isOwner = item.user === Number(userId);

  async function handleDelete() {
    if (window.confirm("Delete this item?")) {
      await api.delete(`/items/${id}/`);
      navigate("/my-inventory");
    }
  }

  async function handleSave() {
    const res = await api.patch(`/items/${id}/`, {
      item_name: itemName,
      description: description,
      quantity: quantity,
    });
    setItem(res.data);
    setIsEditing(false);
  }

  if (isEditing) {
    return (
      <div className="container mt-4">
        <input className="form-control mb-2" value={itemName}
          onChange={e => setItemName(e.target.value)} />
        <textarea className="form-control mb-2" value={description}
          onChange={e => setDescription(e.target.value)} />
        <input className="form-control mb-2" type="number" value={quantity}
          onChange={e => setQuantity(e.target.value)} />
        <button className="btn btn-success me-2" onClick={handleSave}>Save</button>
        <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2>{item.item_name}</h2>
      <p>{item.description}</p>
      <p>Quantity: {item.quantity}</p>
      {isOwner && (
        <div>
          <button className="btn btn-primary me-2" onClick={() => setIsEditing(true)}>Edit</button>
          <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
        </div>
      )}
    </div>
  );
}