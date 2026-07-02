import { useState } from "react";
import API from "../api/axios";

const Matches = () => {
    const [skill, setSkill] = useState("");
    const [role, setRole] = useState("");
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [searched, setSearched] = useState(false);

    const handleSearch = async () => {
        setLoading(true);
        setError("");
        setSearched(true);
        try {
            const res = await API.get("/users/matches", {
                params: { skill, role }
            });
            setMatches(res.data);
        } catch (err) {
            setError("No matches found");
            setMatches([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Find Teammates</h2>
            <div style={styles.searchBox}>
                <input
                    style={styles.input}
                    placeholder="Search by skill (e.g. React)"
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                />
                <select style={styles.input} value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="">All Roles</option>
                    <option value="frontend">Frontend</option>
                    <option value="backend">Backend</option>
                    <option value="fullstack">Fullstack</option>
                    <option value="designer">Designer</option>
                    <option value="ml">ML</option>
                    <option value="other">Other</option>
                </select>
                <button style={styles.button} onClick={handleSearch} disabled={loading}>
                    {loading ? "Searching..." : "Search"}
                </button>
            </div>

            {error && <p style={styles.error}>{error}</p>}

            {!error && searched && matches.length === 0 && !loading && (
                <p style={styles.center}>No matches found</p>
            )}

            <div style={styles.grid}>
                {matches.map((user) => (
                    <div key={user._id} style={styles.card}>
                        <h3 style={styles.name}>{user.name}</h3>
                        <p style={styles.role}>Role: <strong>{user.role}</strong></p>
                        <div style={styles.skills}>
                            {user.skills.map((skill, i) => (
                                <span key={i} style={styles.badge}>{skill}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    container: { padding: "2rem", maxWidth: "1100px", margin: "0 auto" },
    title: { color: "#1e3a5f", marginBottom: "1.5rem" },
    searchBox: { display: "flex", gap: "1rem", marginBottom: "2rem", flexWrap: "wrap" },
    input: { padding: "10px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "14px", minWidth: "200px" },
    button: { padding: "10px 24px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px" },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" },
    card: { background: "#fff", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" },
    name: { margin: "0 0 8px", color: "#1e3a5f" },
    role: { fontSize: "14px", marginBottom: "8px" },
    skills: { display: "flex", flexWrap: "wrap", gap: "6px" },
    badge: { background: "#eff6ff", color: "#2563eb", padding: "3px 10px", borderRadius: "20px", fontSize: "12px" },
    center: { textAlign: "center", color: "#6b7280" },
    error: { color: "red", textAlign: "center" }
};

export default Matches;