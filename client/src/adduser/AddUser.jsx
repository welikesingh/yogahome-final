// Rename file to: AddUser.jsx
import React, { useEffect, useState } from 'react'
import './adduser.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

function AddUser() {
  const [user, setUser] = useState({ name: '', email: '', address: '' });
  const navigate = useNavigate();

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // adjust port/path to match your API (7000 vs 8000; /api/user)
      await axios.post("http://localhost:8000/api/user", user)
      .then((response)=>{toast.success(response.data.message,{position: "top-right"})});
      navigate('/'); // go back after success
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to add user');
    }
  };

  return (
    <div className="addUser">
      <Link to="/" className="btn btn-secondary">
        Back <i className="fa fa-backward" aria-hidden="true"></i>
      </Link>

      <h1>Add new user</h1>

      <form className="addUserForm" onSubmit={handleSubmit}>
        <div className="inputGroup">
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="off"
            placeholder="Enter your name"
            value={user.name}
            onChange={inputHandler}
            required
          />
        </div>

        <div className="inputGroup">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="off"
            placeholder="Enter your email"
            value={user.email}
            onChange={inputHandler}
            required
          />
        </div>

        <div className="inputGroup">
          <label htmlFor="address">Address:</label>
          <input
            id="address"
            name="address"
            type="text"
            autoComplete="off"
            placeholder="Enter your address"
            value={user.address}
            onChange={inputHandler}
            required
          />
        </div>

        <div className="inputGroup">
          <button type="submit" className="btn btn-primary">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default AddUser;
