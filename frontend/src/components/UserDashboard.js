// src/components/UserDashboard.js
import React, { useState, useEffect } from "react";
import api from "../services/api";

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch all stores
  const fetchStores = async () => {
    try {
      const response = await api.get("/stores");
      setStores(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching stores:", error);
      alert("Failed to load stores");
      setLoading(false);
    }
  };

  // Submit or update a rating
  const handleRateStore = async (storeId, rating) => {
    try {
      await api.post(`/stores/${storeId}/rate`, { rating });
      alert("Rating submitted successfully!");
      fetchStores(); // Refresh the list to show updated ratings
    } catch (error) {
      alert(
        "Failed to submit rating: " +
          (error.response?.data?.error || "Unknown error")
      );
    }
  };

  // Safe function to format rating

  const formatRating = (rating) => {
    // Convert to number first, then check if it's valid
    const numericRating = parseFloat(rating);
    if (isNaN(numericRating)) {
      return "No ratings yet";
    }
    return numericRating.toFixed(1);
  };

  useEffect(() => { 
    fetchStores();
  }, []);

  // Filter stores based on search term
  const filteredStores = stores.filter(
    (store) =>
      store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      store.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div>Loading stores...</div>;
  }

  return (
    <div className="user-dashboard">
      <h1>User Dashboard</h1>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search stores by name or address..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: "300px", padding: "8px" }}
        />
      </div>

      {/* Stores List */}
      <div className="stores-list">
        <h2>All Stores</h2>
        {filteredStores.length === 0 ? (
          <p>No stores found.</p>
        ) : (
          filteredStores.map((store) => (
            <div key={store.id} className="store-card">
              <h3>{store.name}</h3>
              <p>
                <strong>Address:</strong> {store.address}
              </p>
              <p>
                <strong>Overall Rating:</strong>{" "}
                {formatRating(store.overall_rating)}
              </p>
              <p>
                <strong>Your Rating:</strong>
                {store.user_rating
                  ? `${store.user_rating} ⭐`
                  : "Not rated yet"}
              </p>

              {/* Rating Buttons */}
              <div className="rating-buttons">
                <p>Rate this store:</p>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleRateStore(store.id, star)}
                    style={{
                      margin: "5px",
                      padding: "8px 12px",
                      backgroundColor:
                        store.user_rating === star ? "#4CAF50" : "#f0f0f0",
                      color: store.user_rating === star ? "white" : "black",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    {star} ⭐
                  </button>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
