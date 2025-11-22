import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/bookings")
      .then(res => {
        console.log("✅ Admin fetched bookings:", res.data); // 🔍 Debug log
        setBookings(res.data);
      })
      .catch(err => console.error("❌ Error fetching bookings:", err));
  }, []);

  // 🔍 Extra debug log to confirm rendering
  console.log("🎯 Rendering bookings:", bookings);

  return (
    <div className="container">
      <h2 className="mb-4">📋 All Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Type</th>
              <th>Title</th>
              <th>Price</th>
              <th>Booking Time</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(b => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.itemType}</td>
                <td>{b.title}</td>
                <td>₹{b.price}</td>
                <td>{new Date(b.bookingTime).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}