import { useEffect, useState } from "react";
import api from "../api/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get("/orders/my-orders").then((res) => {
      setOrders(res.data);
    });
  }, []);

  return (
    <div>
      <h2>My Orders</h2>

      {orders.length === 0 && <p>No orders found</p>}

      {orders.map((order) => (
        <div key={order._id} style={{ marginBottom: "20px" }}>
          <p>Total: ₹{order.totalAmount}</p>
          <p>Status: {order.orderStatus}</p>

          <ul>
            {order.items.map((item) => (
              <li key={item._id}>
                {item.product.name} × {item.quantity}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
