import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function GetUsers() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const nav = useNavigate(); // React Router navigation

    useEffect(() => {
        fetchUsers();
    }, []);

    // Fetch all users
    function fetchUsers() {
        fetch("http://localhost/api/get_users.php", {
            credentials: "include"
        })
            .then(res => res.json())
            .then(data => {
                if (data.status === "success") {
                    setUsers(data.users);
                } else {
                    setError(data.message);
                }
            });
    }

    // Search users by name
    function searchUsers(value) {
        setSearch(value);

        if (value === "") {
            fetchUsers();
            return;
        }

        fetch(`http://localhost/api/search_users.php?q=${value}`, {
            credentials: "include"
        })
            .then(res => res.json())
            .then(data => {
                if (data.status === "success") {
                    setUsers(data.users);
                }
            });
    }

    // Delete a user
    function deleteUser(id) {
        if (!window.confirm("Delete this user?")) return;

        fetch("http://localhost/api/deleteUser.php", {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id })
        })
            .then(res => res.json())
            .then(() => {
                setUsers(prev => prev.filter(u => u.id !== id));
            });
    }

    // Change user role
    function changeRole(id, newRole) {
        fetch("http://localhost/api/change_user_role.php", {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, role: newRole })
        })
            .then(res => res.json())
            .then(data => {
                if (data.status === "success") {
                    setUsers(prev =>
                        prev.map(u => (u.id === id ? { ...u, role: newRole } : u))
                    );
                } else {
                    alert(data.message);
                }
            });
    }

    return (
        <div style={{ marginLeft: "220px", padding: "20px" }}>
            {/* Back Button */}
            <button
                onClick={() => nav("/admin-dashboard")}
                style={{
                    marginBottom: "15px",
                    padding: "8px 15px",
                    background: "#007bff",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                }}
            >
                ← Back to Admin Dashboard
            </button>

            <h2>Users</h2>

            {/* Search Box */}
            <input
                type="text"
                placeholder="Search by username..."
                value={search}
                onChange={e => searchUsers(e.target.value)}
                style={{ marginBottom: "10px", padding: "8px", width: "300px" }}
            />

            {error && <p style={{ color: "red" }}>{error}</p>}

            {/* Users Table */}
            <table border="1" width="100%">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Action</th>
                </tr>
                </thead>
                <tbody>
                {users.length === 0 && (
                    <tr>
                        <td colSpan="5">No users found</td>
                    </tr>
                )}

                {users.map(user => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.username}</td>
                        <td>{user.email}</td>
                        <td>
                            <select
                                value={user.role}
                                onChange={e => changeRole(user.id, e.target.value)}
                            >
                                <option value="user">User</option>
                                <option value="admin">Admin</option>
                                {/* Add more roles here if needed */}
                            </select>
                        </td>
                        <td>
                            <button
                                style={{ color: "red" }}
                                onClick={() => deleteUser(user.id)}
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default GetUsers;
