import React, { useEffect, useState } from 'react'
import './user.css'
import axios from 'axios'
import {Link} from 'react-router-dom'
function UserTable() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Make sure this matches your server (port & route)
        const response = await axios.get('http://localhost:8000/api/users');
        setUsers(response.data);
      } catch (error) {
        console.error('Error while fetching users:', error);
      }
    };
    fetchData();
  }, []);

   return (
    <div className="userTable">
      <Link to="/add" type="button" className="btn btn-primary">
        Add user <i className="fa fa-user-plus" aria-hidden="true"></i>
      </Link>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th scope="col">S.No.</th>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, index) => (
            <tr key={u._id || index}>
              <td>{index + 1}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.address}</td>
              <td className="actionbuttons">
                <button type="button" className="btn btn-info">
                  <i className="fa fa-pencil-square" aria-hidden="true"></i>
                </button>
                <button type="button" className="btn btn-danger">
                  <i className="fa fa-trash" aria-hidden="true"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
        
        User Table</div>
  )
}

export default UserTable;