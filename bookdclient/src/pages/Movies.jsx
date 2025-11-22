import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Movies() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/movies")
      .then(res => setMovies(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleBook = (movie) => {
    axios.post("http://localhost:8080/bookings", {
      itemType: "Movie",
      itemId: movie.id,
      title: movie.title,
      price: movie.price
    })
    .then(() => alert(`🎟️ Booked: ${movie.title}`))
    .catch(err => console.error(err));
  };

  return (
    <div className="container">
      <h2 className="mb-4">🎬 Now Showing</h2>
      <div className="row">
        {movies.length === 0 ? (
          <p>No movies available.</p>
        ) : (
          movies.map(movie => (
            <div key={movie.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{movie.title}</h5>
                  <p className="card-text text-muted">{movie.description}</p>
                  <p><strong>Price:</strong> ₹{movie.price}</p>
                  <button
                    className="btn btn-primary w-100"
                    onClick={() => handleBook(movie)}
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