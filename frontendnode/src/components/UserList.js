import React from 'react';
import api from '../api';

function UserList({ users, fetchUsers, setEditingUser }) {
    const deleteUser = async id => {
        await api.delete(`/users/${id}`);
        fetchUsers();
    };

    return (
        <table className="table table-striped">
            <thead>
            <tr><th>Name</th><th>Email</th><th>Phone</th><th>Actions</th></tr>
            </thead>
            <tbody>
            {users.map(u => (
                <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.phone}</td>
                    <td>
                        <button className="btn btn-warning btn-sm me-2" onClick={() => setEditingUser(u)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteUser(u._id)}>Delete</button>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    );
}

export default UserList;
