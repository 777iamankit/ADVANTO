// src/components/OwnerDashboard.js
import React, { useState, useEffect } from 'react';
import api from '../services/api';

const OwnerDashboard = () => {
  const [storeData, setStoreData] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch store data and ratings
  const fetchStoreData = async () => {
    try {
      const [storeResponse, ratingsResponse] = await Promise.all([
        api.get('/owner/my-store'),
        api.get('/owner/my-ratings')
      ]);
      
      setStoreData(storeResponse.data);
      setRatings(ratingsResponse.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching store data:', error);
      alert('Failed to load store data');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStoreData();
  }, []);

  // Safe function to format rating
  const formatRating = (rating) => {
    if (rating === null || rating === undefined) {
      return 'No ratings yet';
    }
    
    const numericRating = parseFloat(rating);
    if (isNaN(numericRating)) {
      return 'No ratings yet';
    }
    
    return numericRating.toFixed(1);
  };

  if (loading) {
    return <div>Loading store data...</div>;
  }

  return (
    <div className="owner-dashboard">
      <h1>Store Owner Dashboard</h1>
      
      {/* Store Information */}
      {storeData && (
        <div className="store-info">
          <h2>My Store: {storeData.name || 'Unnamed Store'}</h2>
          <p><strong>Address:</strong> {storeData.address || 'No address provided'}</p>
          <p><strong>Average Rating:</strong> {formatRating(storeData.average_rating)}</p>
        </div>
      )}

      {/* Ratings List */}
      <div className="ratings-section">
        <h2>Customer Ratings</h2>
        {ratings.length === 0 ? (
          <p>No ratings yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Email</th>
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>
              {ratings.map(rating => (
                <tr key={rating.id}>
                  <td>{rating.name || 'Unknown Customer'}</td>
                  <td>{rating.email || 'No email'}</td>
                  <td>{rating.rating} ⭐</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default OwnerDashboard;