import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import Events from "./pages/Events";
import Movies from "./pages/Movies";

function App() {
  return (
    <Router>
      <div className="d-flex vh-100">
        {/* Sidebar */}
        <div className="bg-dark text-white p-3" style={{ width: "250px" }}>
          <h3 className="text-center mb-4">Bookd Admin</h3>
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <Link to="/" className="nav-link text-white">Dashboard</Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/events" className="nav-link text-white">Events</Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/movies" className="nav-link text-white">Movies</Link>
            </li>           
            <li className="nav-item mb-2">
              <Link to="/bookings" className="nav-link text-white">Bookings</Link>
            </li>
            <li className="nav-item mb-2">
              <Link to="/users" className="nav-link text-white">Users</Link>
            </li>
            <li className="nav-item mt-4 border-top pt-3">
              <a href="#" className="nav-link text-white">Logout</a>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="flex-grow-1 bg-light">
          <nav className="navbar navbar-light bg-white shadow-sm px-4">
            <span className="navbar-brand mb-0 h4">Bookd Admin Panel</span>
          </nav>

          <div className="container-fluid mt-4">
            <Routes>
              <Route path="/events" element={<Events />} />
              <Route path="/movies" element={<Movies />} /> 
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;