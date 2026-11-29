import { useState, useEffect } from "react";
import api from "../api";
import ItemCard from "../components/ItemCard";

export default function AllItems() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/items/").then(res => setItems(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h2>All Items</h2>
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