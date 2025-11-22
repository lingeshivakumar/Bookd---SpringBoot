import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Events() {
  const [events, setEvents] = useState([]);

  // ✅ Fetch all events from backend
  useEffect(() => {
    axios
      .get("http://localhost:8080/events")
      .then((res) => setEvents(res.data))
      .catch((err) => console.error("Error fetching events:", err));
  }, []);

  // ✅ Handle booking
  const handleBook = (event) => {
    axios
      .post("http://localhost:8080/bookings", {
        itemType: "Event",
        itemId: event.id,
        title: event.title,
        price: event.price,
      })
      .then(() => alert(`🎟️ Booked: ${event.title}`))
      .catch((err) => console.error("Booking failed:", err));
  };

  return (
    <div className="container">
      <h2 className="mb-4">📅 Upcoming Events</h2>
      <div className="row">
        {events.length === 0 ? (
          <p>No events found.</p>
        ) : (
          events.map((event) => (
            <div key={event.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{event.title}</h5>
                  <p className="card-text text-muted">{event.description}</p>
                  <p><strong>Date:</strong> {event.date}</p>
                  <p><strong>Venue:</strong> {event.venue}</p>
                  <p><strong>Price:</strong> ₹{event.price}</p>
                  <button
                    className="btn btn-success w-100"
                    onClick={() => handleBook(event)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}