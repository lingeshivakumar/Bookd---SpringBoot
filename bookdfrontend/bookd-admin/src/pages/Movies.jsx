import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    date: "",
    venue: "",
    price: "",
  });
  const [editMovie, setEditMovie] = useState(null);

  // ✅ Fetch all movies from backend
  const fetchMovies = async () => {
    try {
      const res = await axios.get("http://localhost:8080/movies");
      setMovies(res.data);
    } catch (err) {
      toast.error("Failed to fetch movies!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // ✅ Add new movie
  const handleAddMovie = async () => {
    try {
      await axios.post("http://localhost:8080/movies", newMovie);
      toast.success("Movie added successfully!");
      setNewMovie({ title: "", description: "", date: "", venue: "", price: "" });
      fetchMovies();
    } catch {
      toast.error("Failed to add movie!");
    }
  };

  // ✅ Delete movie
  const handleDeleteMovie = async (id) => {
    if (!window.confirm("Are you sure you want to delete this movie?")) return;
    try {
      await axios.delete(`http://localhost:8080/movies/${id}`);
      toast.error("Movie deleted!");
      fetchMovies();
    } catch {
      toast.error("Failed to delete movie!");
    }
  };

  // ✅ Update movie
  const handleUpdateMovie = async () => {
    try {
      await axios.put(`http://localhost:8080/movies/${editMovie.id}`, editMovie);
      toast.info("Movie updated!");
      setEditMovie(null);
      fetchMovies();
    } catch {
      toast.error("Failed to update movie!");
    }
  };

  return (
    <div className="container mt-4">
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="card shadow-lg border-0">
        <div className="card-body">
          <h2 className="fw-bold text-center mb-4 text-danger">🎬 Manage Movies</h2>

          {/* ➕ Add Movie Form */}
          <div className="card p-3 mb-4 shadow-sm">
            <h5 className="fw-semibold mb-3 text-secondary">Add New Movie</h5>
            <div className="row g-2">
              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Title"
                  value={newMovie.title}
                  onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                />
              </div>
              <div className="col-md-2">
                <input
                  type="date"
                  className="form-control"
                  value={newMovie.date}
                  onChange={(e) => setNewMovie({ ...newMovie, date: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Venue"
                  value={newMovie.venue}
                  onChange={(e) => setNewMovie({ ...newMovie, venue: e.target.value })}
                />
              </div>
              <div className="col-md-2">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Price (₹)"
                  value={newMovie.price}
                  onChange={(e) => setNewMovie({ ...newMovie, price: e.target.value })}
                />
              </div>
              <div className="col-md-12 mt-2">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Description"
                  value={newMovie.description}
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, description: e.target.value })
                  }
                />
              </div>
              <div className="col-md-12 mt-3 text-end">
                <button className="btn btn-success px-4" onClick={handleAddMovie}>
                  🎥 Add Movie
                </button>
              </div>
            </div>
          </div>

          {/* 🎞️ Movies Table */}
          {loading ? (
            <div className="text-center text-muted py-5">Loading movies...</div>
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
                {movies.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center text-muted">
                      No movies found.
                    </td>
                  </tr>
                ) : (
                  movies.map((movie) => (
                    <tr key={movie.id}>
                      <td>{movie.id}</td>
                      <td>{movie.title}</td>
                      <td>{movie.date}</td>
                      <td>{movie.venue}</td>
                      <td>{movie.price}</td>
                      <td>{movie.description}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-primary me-2"
                          onClick={() => setEditMovie(movie)}
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeleteMovie(movie.id)}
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
      {editMovie && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.6)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Edit Movie</h5>
                <button
                  className="btn-close"
                  onClick={() => setEditMovie(null)}
                ></button>
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Title"
                  value={editMovie.title}
                  onChange={(e) => setEditMovie({ ...editMovie, title: e.target.value })}
                />
                <input
                  type="date"
                  className="form-control mb-2"
                  value={editMovie.date}
                  onChange={(e) => setEditMovie({ ...editMovie, date: e.target.value })}
                />
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Venue"
                  value={editMovie.venue}
                  onChange={(e) => setEditMovie({ ...editMovie, venue: e.target.value })}
                />
                <input
                  type="number"
                  className="form-control mb-2"
                  placeholder="Price (₹)"
                  value={editMovie.price}
                  onChange={(e) => setEditMovie({ ...editMovie, price: e.target.value })}
                />
                <textarea
                  className="form-control mb-2"
                  placeholder="Description"
                  value={editMovie.description}
                  onChange={(e) =>
                    setEditMovie({ ...editMovie, description: e.target.value })
                  }
                />
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setEditMovie(null)}>
                  Cancel
                </button>
                <button className="btn btn-success" onClick={handleUpdateMovie}>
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