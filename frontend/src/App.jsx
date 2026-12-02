
import { useEffect, useState } from "react";
import "./App.css";
import Signup from "./Signup";
import Login from "./Login";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [location, setLocation] = useState("All");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/restaurants")
      .then((response) => response.json())
      .then((data) => setRestaurants(data))
      .catch((error) => console.log("Fetch error:", error));
  }, []);

  const toggleFavorite = (restaurant) => {
    const alreadyFavorite = favorites.some(
      (fav) => fav._id === restaurant._id
    );

    if (alreadyFavorite) {
      setFavorites(
        favorites.filter((fav) => fav._id !== restaurant._id)
      );
    } else {
      setFavorites([...favorites, restaurant]);
    }
  };

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch =
      restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
      restaurant.location.toLowerCase().includes(search.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(search.toLowerCase());

    const matchesRating = restaurant.rating >= minRating;
    const matchesPrice = restaurant.price <= maxPrice;

    const matchesLocation =
      location === "All" || restaurant.location === location;

    return (
      matchesSearch &&
      matchesRating &&
      matchesPrice &&
      matchesLocation
    );
  });

  return (
    <div>
      <nav className="navbar">
        <div className="logo">🍽️ DineMate</div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#restaurants">Restaurants</a>
          <a href="#favorites">
            ❤️ Favorites ({favorites.length})
          </a>
          <a href="#about">About</a>
          <Link to="/signup">Sign Up</Link>
        </div>
      </nav>

      <h1>Find Your Perfect Restaurant</h1>

      <p>
        Restaurants found: {filteredRestaurants.length}
      </p>

      <input
        type="text"
        placeholder="Search restaurant..."
        className="search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={minRating}
        onChange={(e) => setMinRating(Number(e.target.value))}
      >
        <option value={0}>All Ratings</option>
        <option value={4}>⭐ 4.0+</option>
        <option value={4.5}>⭐ 4.5+</option>
      </select>

      <select
        value={maxPrice}
        onChange={(e) => setMaxPrice(Number(e.target.value))}
      >
        <option value={10000}>All Prices</option>
        <option value={300}>₹300 or less</option>
        <option value={500}>₹500 or less</option>
        <option value={700}>₹700 or less</option>
      </select>

      <select
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      >
        <option value="All">All Locations</option>
        <option value="Hyderabad">📍 Hyderabad</option>
        <option value="Bengaluru">📍 Bengaluru</option>
        <option value="Tirupati">📍 Tirupati</option>
      </select>

      {selectedRestaurant && (
        <div className="restaurant-details">
          {selectedRestaurant.image && (
            <img
              src={selectedRestaurant.image}
              alt={selectedRestaurant.name}
              className="details-image"
            />
          )}

          <h2>{selectedRestaurant.name}</h2>

          <p>📍 {selectedRestaurant.location}</p>
          <p>🍴 {selectedRestaurant.cuisine}</p>
          <p>⭐ {selectedRestaurant.rating}</p>
          <p>💰 ₹{selectedRestaurant.price}</p>

          <button onClick={() => setSelectedRestaurant(null)}>
            Close
          </button>
        </div>
      )}

      <div className="restaurant-container" id="restaurants">
        {filteredRestaurants.map((restaurant) => {
          const isFavorite = favorites.some(
            (fav) => fav._id === restaurant._id
          );

          return (
            <div className="restaurant-card" key={restaurant._id}>
              {restaurant.image && (
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="restaurant-image"
                />
              )}

              <h3>{restaurant.name}</h3>

              <p>📍 {restaurant.location}</p>
              <p>🍴 {restaurant.cuisine}</p>
              <p>⭐ {restaurant.rating}</p>
              <p>💰 ₹{restaurant.price}</p>

              <button
                className="favorite-button"
                onClick={() => toggleFavorite(restaurant)}
              >
                {isFavorite
                  ? "❤️ Favorited"
                  : "🤍 Add to Favorites"}
              </button>

              <button
                onClick={() => setSelectedRestaurant(restaurant)}
              >
                View Restaurant
              </button>
            </div>
          );
        })}
      </div>

      <div id="favorites" className="favorites-section">
        <h2>❤️ My Favorites</h2>

        {favorites.length === 0 ? (
          <p>No favorite restaurants yet.</p>
        ) : (
          favorites.map((restaurant) => (
            <div className="favorite-item" key={restaurant._id}>
              <strong>{restaurant.name}</strong>
              <span> — ⭐ {restaurant.rating}</span>
            </div>
          ))
        )}
      </div>

      <div id="about" className="about-section">
        <h2>About DineMate</h2>
        <p>
          DineMate helps you find restaurants based on location,
          cuisine, rating and price.
        </p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      
    </BrowserRouter>
  );
}

export default App;
