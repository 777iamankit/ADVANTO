// src/components/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddStoreForm, setShowAddStoreForm] = useState(false);
  const [storeOwners, setStoreOwners] = useState([]);

  // Add Store Form State
  const [newStore, setNewStore] = useState({
    name: '',
    email: '',
    address: '',
    owner_id: ''
  });


  const [showAddUserForm, setShowAddUserForm] = useState(false);
const [newUser, setNewUser] = useState({
  name: '',
  email: '',
  password: '',
  address: '',
  role: 'user'
});

// Handle Add User
const handleAddUser = async (e) => {
  e.preventDefault();
  try {
    await api.post('/admin/users/add', newUser);
    alert('User added successfully!');
    setNewUser({ name: '', email: '', password: '', address: '', role: 'user' });
    setShowAddUserForm(false);
    fetchUsers(); // Refresh users list
    fetchStats(); // Refresh statistics
  } catch (error) {
    alert('Failed to add user: ' + (error.response?.data?.error || 'Unknown error'));
  }
};

const handleUserInputChange = (e) => {
  setNewUser({
    ...newUser,
    [e.target.name]: e.target.value
  });
};

  // Fetch dashboard statistics
  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/dashboard');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
      alert('Failed to load dashboard statistics');
    }
  };

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const response = await api.get('/admin/users');
      setUsers(response.data);
      
      // Extract store owners for the dropdown
      const owners = response.data.filter(user => user.role === 'owner');
      setStoreOwners(owners);
    } catch (error) {
      console.error('Error fetching users:', error);
      alert('Failed to load users');
    }
  };

  // Fetch all stores
  const fetchStores = async () => {
    try {
      const response = await api.get('/admin/stores');
      setStores(response.data);
    } catch (error) {
      console.error('Error fetching stores:', error);
      alert('Failed to load stores');
    }
  };

  // Load all data on component mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchStats(), fetchUsers(), fetchStores()]);
      setLoading(false);
    };
    loadData();
  }, []);

  // Handle Add Store Form
  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/stores/add', newStore);
      alert('Store added successfully!');
      setNewStore({ name: '', email: '', address: '', owner_id: '' });
      setShowAddStoreForm(false);
      fetchStores(); // Refresh the stores list
      fetchStats(); // Refresh statistics
    } catch (error) {
      alert('Failed to add store: ' + (error.response?.data?.error || 'Unknown error'));
    }
  };

  const handleStoreInputChange = (e) => {
    setNewStore({
      ...newStore,
      [e.target.name]: e.target.value
    });
  };

  if (loading) {
    return <div>Loading dashboard...</div>;
  }

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      
      {/* Add Store Button */}

      <button 
      className="add-btn"
      onClick={() => setShowAddUserForm(!showAddUserForm)}
      style={{marginLeft: '10px',marginBotton:'10px'}}
    >
      {showAddUserForm ? 'Cancel Add User' : '+ Add New User'}
    </button>

      <div className="admin-actions">
        <button 
          className="add-store-btn"
          onClick={() => setShowAddStoreForm(!showAddStoreForm)}
        >
          {showAddStoreForm ? 'Cancel' : '+ Add New Store'}
        </button>
      </div>

      {/* Add Store Form */}
      {showAddStoreForm && (
        <div className="add-store-form">
          <h3>Add New Store</h3>
          <form onSubmit={handleAddStore}>
            <div className="form-row">
              <div className="form-group">
                <label>Store Name *</label>
                <input
                  type="text"
                  name="name"
                  value={newStore.name}
                  onChange={handleStoreInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Store Email *</label>
                <input
                  type="email"
                  name="email"
                  value={newStore.email}
                  onChange={handleStoreInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Address *</label>
              <input
                type="text"
                name="address"
                value={newStore.address}
                onChange={handleStoreInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Store Owner *</label>
              <select
                name="owner_id"
                value={newStore.owner_id}
                onChange={handleStoreInputChange}
                required
              >
                <option value="">Select Store Owner</option>
                {storeOwners.map(owner => (
                  <option key={owner.id} value={owner.id}>
                    {owner.name} ({owner.email})
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="submit-btn">
              Add Store
            </button>
          </form>
        </div>
      )}


      {/* Add User Form */}
{showAddUserForm && (
  <div className="add-form">
    <h3>Add New User</h3>
    <form onSubmit={handleAddUser}>
      <div className="form-row">
        <div className="form-group">
          <label>Name *</label>
          <input
            type="text"
            name="name"
            value={newUser.name}
            onChange={handleUserInputChange}
            placeholder="Full name (20-60 characters)"
            required
          />
        </div>
        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={newUser.email}
            onChange={handleUserInputChange}
            placeholder="Email address"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Password *</label>
          <input
            type="password"
            name="password"
            value={newUser.password}
            onChange={handleUserInputChange}
            placeholder="8-16 chars, 1 uppercase, 1 special char"
            required
          />
        </div>
        <div className="form-group">
          <label>Role *</label>
          <select
            name="role"
            value={newUser.role}
            onChange={handleUserInputChange}
            required
          >
            <option value="user">Normal User</option>
            <option value="owner">Store Owner</option>
            <option value="admin">Administrator</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Address</label>
        <input
          type="text"
          name="address"
          value={newUser.address}
          onChange={handleUserInputChange}
          placeholder="Optional address"
        />
      </div>

      <button type="submit" className="submit-btn">
        Add User
      </button>
    </form>
  </div>
)}

      {/* Statistics Section */}
      <div className="stats">
        <h2>Platform Statistics</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p>{stats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Total Stores</h3>
            <p>{stats.totalStores}</p>
          </div>
          <div className="stat-card">
            <h3>Total Ratings</h3>
            <p>{stats.totalRatings}</p>
          </div>
        </div>
      </div>

      {/* Users List Section */}
      <div className="users-section">
        <h2>All Users ({users.length})</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.address}</td>
                <td>{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Stores List Section */}
      <div className="stores-section">
        <h2>All Stores ({stores.length})</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Owner ID</th>
              <th>Rating</th>
            </tr>
          </thead>
          <tbody>
            {stores.map(store => (
              <tr key={store.id}>
                <td>{store.name}</td>
                <td>{store.email}</td>
                <td>{store.address}</td>
                <td>{store.owner_id}</td>
                <td>{store.rating || 'No ratings yet'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};




export default AdminDashboard;