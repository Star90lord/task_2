import { useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
    const { user } = useAuth();
    const [form, setForm] = useState({
        skills: user?.skills?.join(", ") || "",
        role: user?.role || "other",
        available: user?.available ?? true,
    });
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
        setForm({ ...form, [e.target.name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");
        try {
            await API.put("/users/profile", {
                ...form,
                skills: form.skills.split(",").map((s) => s.trim()),
            });
            setSuccess("Profile updated successfully!");
        } catch (err) {
            setError(err.response?.data?.message || "Update failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Update Profile</h2>
                <p style={styles.subtitle}>Logged in as <strong>{user?.name}</strong></p>
                {success && <p style={styles.success}>{success}</p>}
                {error && <p style={styles.error}>{error}</p>}
                <form onSubmit={handleSubmit}>
                    <label style={styles.label}>Skills (comma separated)</label>
                    <input style={styles.input} name="skills" value={form.skills} onChange={handleChange} placeholder="React, Node.js, MongoDB" />
                    <label style={styles.label}>Role</label>
                    <select style={styles.input} name="role" value={form.role} onChange={handleChange}>
                        <option value="fullstack">Fullstack</option>
                        <option value="frontend">Frontend</option>
                        <option value="backend">Backend</option>
                        <option value="designer">Designer</option>
                        <option value="ml">ML</option>
                        <option value="other">Other</option>
                    </select>
                    <div style={styles.checkboxRow}>
                        <input type="checkbox" name="available" checked={form.available} onChange={handleChange} />
                        <label style={{ fontSize: "14px" }}>Available for a team</label>
                    </div>
                    <button style={styles.button} type="submit" disabled={loading}>
                        {loading ? "Updating..." : "Update Profile"}
                    </button>
                </form>
            </div>
        </div>
    );
};

const styles = {
    container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#f0f4ff" },
    card: { background: "#fff", padding: "2rem", borderRadius: "12px", width: "100%", maxWidth: "460px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" },
    title: { color: "#1e3a5f", marginBottom: "4px" },
    subtitle: { color: "#6b7280", fontSize: "14px", marginBottom: "1.5rem" },
    label: { display: "block", fontSize: "13px", color: "#374151", marginBottom: "4px", fontWeight: "bold" },
    input: { width: "100%", padding: "10px", marginBottom: "1rem", borderRadius: "8px", border: "1px solid #ddd", fontSize: "14px", boxSizing: "border-box" },
    button: { width: "100%", padding: "10px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "8px", fontSize: "16px", cursor: "pointer", marginTop: "0.5rem" },
    checkboxRow: { display: "flex", alignItems: "center", gap: "8px", marginBottom: "1rem" },
    success: { color: "green", textAlign: "center", marginBottom: "1rem" },
    error: { color: "red", textAlign: "center", marginBottom: "1rem" }
};

export default Profile;