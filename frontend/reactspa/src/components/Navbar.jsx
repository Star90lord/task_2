import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav style={styles.nav}>
            <div style={styles.brand}>🚀 HackTeam Finder</div>
            <div style={styles.links}>
                <Link style={styles.link} to="/users">Users</Link>
                <Link style={styles.link} to="/matches">Find Teammates</Link>
                {user ? (
                    <>
                        <Link style={styles.link} to="/profile">Profile</Link>
                        <button style={styles.button} onClick={handleLogout}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link style={styles.link} to="/login">Login</Link>
                        <Link style={styles.link} to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

const styles = {
    nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 2rem", background: "#1e3a5f", color: "#fff" },
    brand: { fontSize: "20px", fontWeight: "bold", color: "#fff" },
    links: { display: "flex", gap: "1.5rem", alignItems: "center" },
    link: { color: "#fff", textDecoration: "none", fontSize: "14px" },
    button: { background: "#ef4444", color: "#fff", border: "none", padding: "6px 16px", borderRadius: "6px", cursor: "pointer", fontSize: "14px" }
};

export default Navbar;