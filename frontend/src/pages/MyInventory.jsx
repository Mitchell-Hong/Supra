import { useState, useEffect } from "react";
import api from "../api";
import ItemCard from "../components/ItemCard";

export default function MyInventory() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/items/mine/").then(res => setItems(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h2>My Inventory</h2>
      {items.length === 0 ? (
        <p>No items yet.</p>
      ) : (
        <div className="row">
          {items.map(item => <ItemCard key={item.id} item={item} />)}
        </div>
      )}
    </div>
  );
}