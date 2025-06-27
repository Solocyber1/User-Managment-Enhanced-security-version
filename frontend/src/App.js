import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DOMPurify from 'dompurify';
import './App.css';

const App = () => {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', role: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/users')
      .then(res => setUsers(res.data))
      .catch(err => console.error('Error fetching users:', err));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    const { name, email, role } = formData;

    if (!name || !email || !role) {
      setError('All fields are required.');
      return;
    }

   const isValidString = (value, maxLength) =>
  typeof value === 'string' &&
  value.trim() !== '' &&
  value.length <= maxLength;

if (
  !isValidString(name, 30) ||
  !isValidString(email, 100) ||
  !isValidString(role, 20)
) {
  setError('Invalid or unsafe input.');
  return;
}


    const xssPattern = /<script.*?>.*?<\/script>/gi;
    if (xssPattern.test(name) || xssPattern.test(email)) {
      setError('Invalid input detected.');
      return;
    }

    const emailExists = users.some(user => user.email === email);
    if (emailExists) {
      setError('Email already exists!');
      return;
    }

    setError('');

    const sanitizedData = {
      name: DOMPurify.sanitize(name),
      email: DOMPurify.sanitize(email),
      role: DOMPurify.sanitize(role),
    };

    axios.post('http://localhost:5000/api/users', sanitizedData)
      .then(res => {
        setUsers([...users, res.data]);
        setFormData({ name: '', email: '', role: '' });
      })
      .catch(err => {
        console.error('Error adding user:', err);
      });
  };

  const deleteUser = (email) => {
    axios.delete(`http://localhost:5000/api/users/${email}`)
      .then(() => {
        setUsers(users.filter(user => user.email !== email));
      })
      .catch(err => {
        console.error('Error deleting user:', err);
      });
  };

  return (
    <div className="container">
      <h1>User Management</h1>
      {error && <div className="error">{error}</div>}
      <div>
        <h2>Add User</h2>
        <form>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleInputChange}
            maxLength={30}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleInputChange}
            maxLength={100}
            required
          />
          <input
            type="text"
            name="role"
            placeholder="Role"
            value={formData.role}
            onChange={handleInputChange}
            maxLength={20}
            required
          />
          <button type="button" onClick={handleSubmit}>Add User</button>
        </form>
      </div>
      <div>
        <h2>User List</h2>
        <ul>
          {users.map((user, index) => (
            <li key={index}>
              {user.name} - {user.email} - {user.role}
              <button onClick={() => deleteUser(user.email)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default App;
