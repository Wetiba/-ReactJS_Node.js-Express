import React, { useState, useEffect } from 'react';
import api from '../api';

function UserForm({ fetchUsers, editingUser, setEditingUser }) {
    const [user, setUser] = useState({ name: '', email: '', phone: '' });

    useEffect(() => {
        if (editingUser) {
            setUser(editingUser);
        }
    }, [editingUser]);

    const handleChange = e => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    const handleSubmit = async e => {
        e.preventDefault();
        if (editingUser) {
            await api.put(`/users/${editingUser._id}`, user);
            setEditingUser(null);
        } else {
            await api.post('/users', user);
        }
        setUser({ name: '', email: '', phone: '' });
        fetchUsers();
    };

    return (
        <form onSubmit={handleSubmit} className="mb-4">
            <input name="name" value={user.name} onChange={handleChange} placeholder="Name" className="form-control mb-2" required />
            <input name="email" value={user.email} onChange={handleChange} placeholder="Email" className="form-control mb-2" required />
            <input name="phone" value={user.phone} onChange={handleChange} placeholder="Phone" className="form-control mb-2" required />
            <button type="submit" className="btn btn-primary">
                {editingUser ? "Update" : "Add"} User
            </button>
        </form>
    );
}

export default UserForm;
