import { Link } from "react-router-dom";
import { truncate } from "../utils";

export default function ItemCard({ item }) {
  return (
    <div className="col-md-4 mb-3">
      <div className="card h-100">
        <div className="card-body">
          <h5 className="card-title">{item.item_name}</h5>
          <p className="card-text">{truncate(item.description)}</p>
          <p>Quantity: {item.quantity}</p>
          <Link to={`/items/${item.id}`} className="btn btn-primary btn-sm">View</Link>
        </div>
      </div>
    </div>
  );
}