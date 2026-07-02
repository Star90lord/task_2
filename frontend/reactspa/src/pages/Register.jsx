import { useState } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "", email: "", password: "", skills: "", role: "fullstack"
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        try {
            await API.post("/auth/register", {
                ...form,
                skills: form.skills.split(",").map((s) => s.trim()),
            });
            navigate("/login");
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Create Account</h2>
                {error && <p style={styles.error}>{error}</p>}
                <form onSubmit={handleSubmit}>
                    <input style={styles.input} name="name" placeholder="Full Name" onChange={handleChange} required />
                    <input style={styles.input} name="email" placeholder="Email" type="email" onChange={handleChange} required />
                    <input style={styles.input} name="password" placeholder="Password" type="password" onChange={handleChange} required />
                    <input style={styles.input} name="skills" placeholder="Skills (e.g. React, Node.js)" onChange={handleChange} />
                    <select style={styles.input} name="role" onChange={handleChange}>
                        <option value="fullstack">Fullstack</option>
                        <option value="frontend">Frontend</option>
                        <option value="backend">Backend</option>
                        <option value="designer">Designer</option>
                        <option value="ml">ML</option>
                        <option value="other">Other</option>
                    </select>
                    <button style={styles.button} type="submit" disabled={loading}>
                        {loading ? "Registering..." : "Register"}
                    </button>
                </form>
                <p style={styles.link}>Already have an account? <Link to="/login">Login</Link></p>
            </div>
        </div>
    );
};

const styles = {
    container: { display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#f0f4ff" },
    card: { background: "#fff", padding: "2rem", borderRadius: "12px", width: "100%", maxWidth: "420px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" },
    title: { textAlign: "center", marginBottom: "1.5rem", color: "#1e3a5f" },
    input: { width: "100%", padding: "10px", marginBottom: "1rem", borderRadius: "8px", border: "1px solid #ddd", fontSize: "14px", boxSizing: "border-box" },
    button: { width: "100%", padding: "10px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "8px", fontSize: "16px", cursor: "pointer" },
    error: { color: "red", marginBottom: "1rem", textAlign: "center" },
    link: { textAlign: "center", marginTop: "1rem", fontSize: "14px" }
};

export default Register;