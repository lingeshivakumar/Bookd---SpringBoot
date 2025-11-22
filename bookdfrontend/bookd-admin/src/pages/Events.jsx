import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newEvent, setNewEvent] = useState({
    title: "",
    description: "",
    date: "",
    venue: "",
    price: "",
  });
  const [editEvent, setEditEvent] = useState(null);

  // ✅ Fetch all events from backend
  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:8080/events");
      setEvents(res.data);
    } catch (err) {
      toast.error("Failed to fetch events!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // ✅ Add new event
  const handleAddEvent = async () => {
    try {
      await axios.post("http://localhost:8080/events", newEvent);
      toast.success("Event added successfully!");
      setNewEvent({ title: "", description: "", date: "", venue: "", price: "" });
      fetchEvents();
    } catch {
      toast.error("Failed to add event!");
    }
  };

  // ✅ Delete event
  const handleDeleteEvent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      await axios.delete(`http://localhost:8080/events/${id}`);
      toast.error("Event deleted!");
      fetchEvents();
    } catch {
      toast.error("Failed to delete event!");
    }
  };

  // ✅ Update event
  const handleUpdateEvent = async () => {
    try {
      await axios.put(`http://localhost:8080/events/${editEvent.id}`, editEvent);
      toast.info("Event updated!");
      setEditEvent(null);
      fetchEvents();
    } catch {
      toast.error("Failed to update event!");
    }
  };

  return (
    <div className="container mt-4">
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="card shadow-lg border-0">
        <div className="card-body">
          <h2 className="fw-bold text-center mb-4 text-primary">🎟️ Manage Events</h2>

          {/* ➕ Add Event Form */}
          <div className="card p-3 mb-4 shadow-sm">
            <h5 className="fw-semibold mb-3 text-secondary">Add New Event</h5>
            <div className="row g-2">
              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Title"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                />
              </div>
              <div className="col-md-2">
                <input
                  type="date"
                  className="form-control"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Venue"
                  value={newEvent.venue}
                  onChange={(e) => setNewEvent({ ...newEvent, venue: e.target.value })}
                />
              </div>
              <div className="col-md-2">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Price (₹)"
                  value={newEvent.price}
                  onChange={(e) => setNewEvent({ ...newEvent, price: e.target.value })}
                />
              </div>
              <div className="col-md-12 mt-2">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Description"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                />
              </div>
              <div className="col-md-12 mt-3 text-end">
                <button className="btn btn-success px-4" onClick={handleAddEvent}>
                  ➕ Add Event
                </button>
              </div>
            </div>
          </div>

          {/* 🧾 Events Table */}
          {loading ? (
            <div className="text-center text-muted py-5">Loading events...</div>
          ) : (
            <table className="table table-striped table-hover align-middle text-center shadow-sm">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Date</th>
                  <th>Venue</th>
                  <th>Price (₹)</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center text-muted">
                      No events found.
                    </td>
                  </tr>
                ) : (
                  events.map((event) => (
                    <tr key={event.id}>
                      <td>{event.id}</td>
                      <td>{event.title}</td>
                      <td>{event.date}</td>
                      <td>{event.venue}</td>
                      <td>{event.price}</td>
                      <td>{event.description}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-primary me-2"
                          onClick={() => setEditEvent(event)}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeleteEvent(event.id)}
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* ✏️ Edit Modal */}
      {editEvent && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.6)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Edit Event</h5>
                <button
                  className="btn-close"
                  onClick={() => setEditEvent(null)}
                ></button>
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Title"
                  value={editEvent.title}
                  onChange={(e) => setEditEvent({ ...editEvent, title: e.target.value })}
                />
                <input
                  type="date"
                  className="form-control mb-2"
                  value={editEvent.date}
                  onChange={(e) => setEditEvent({ ...editEvent, date: e.target.value })}
                />
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Venue"
                  value={editEvent.venue}
                  onChange={(e) => setEditEvent({ ...editEvent, venue: e.target.value })}
                />
                <input
                  type="number"
                  className="form-control mb-2"
                  placeholder="Price (₹)"
                  value={editEvent.price}
                  onChange={(e) => setEditEvent({ ...editEvent, price: e.target.value })}
                />
                <textarea
                  className="form-control mb-2"
                  placeholder="Description"
                  value={editEvent.description}
                  onChange={(e) =>
                    setEditEvent({ ...editEvent, description: e.target.value })
                  }
                />
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setEditEvent(null)}>
                  Cancel
                </button>
                <button className="btn btn-success" onClick={handleUpdateEvent}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}