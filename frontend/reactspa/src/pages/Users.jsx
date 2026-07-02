import { useEffect, useState } from "react";
import API from "../api/axios";

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await API.get("/users");
                setUsers(res.data);
            } catch (err) {
                setError("Failed to fetch users");
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    if (loading) return <p style={styles.center}>Loading users...</p>;
    if (error) return <p style={styles.error}>{error}</p>;

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>All Participants</h2>
            <div style={styles.grid}>
                {users.map((user) => (
                    <div key={user._id} style={styles.card}>
                        <h3 style={styles.name}>{user.name}</h3>
                        <p style={styles.email}>{user.email}</p>
                        <p style={styles.role}>Role: <strong>{user.role}</strong></p>
                        <div style={styles.skills}>
                            {user.skills.map((skill, i) => (
                                <span key={i} style={styles.badge}>{skill}</span>
                            ))}
                        </div>
                        <p style={{ color: user.available ? "green" : "red", fontSize: "13px" }}>
                            {user.available ? "✅ Available" : "❌ Not Available"}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    container: { padding: "2rem", maxWidth: "1100px", margin: "0 auto" },
    title: { color: "#1e3a5f", marginBottom: "1.5rem" },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" },
    card: { background: "#fff", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" },
    name: { margin: "0 0 4px", color: "#1e3a5f" },
    email: { fontSize: "13px", color: "#6b7280", marginBottom: "8px" },
    role: { fontSize: "14px", marginBottom: "8px" },
    skills: { display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "8px" },
    badge: { background: "#eff6ff", color: "#2563eb", padding: "3px 10px", borderRadius: "20px", fontSize: "12px" },
    center: { textAlign: "center", marginTop: "2rem" },
    error: { color: "red", textAlign: "center", marginTop: "2rem" }
};

export default Users;