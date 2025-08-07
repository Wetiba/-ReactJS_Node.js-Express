import React, { useState, useEffect } from 'react';
import api from './api';
import UserForm from './components/UserForm';
import UserList from './components/UserList';

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = async () => {
    const res = await api.get('/users');
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
      <div className="container mt-4">
        <h2>User Management App</h2>
        <UserForm fetchUsers={fetchUsers} editingUser={editingUser} setEditingUser={setEditingUser} />
        <UserList users={users} fetchUsers={fetchUsers} setEditingUser={setEditingUser} />
      </div>
  );
}

export default App;
