import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { adminFetch } from "../../services/adminApi";

function AdminLogin() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (event) => {

        event.preventDefault();
        setLoading(true);
        setError("");

        try {

            const response = await adminFetch(
                "http://localhost:8080/api/auth/login",
                {
                    method: "POST",
                    body: new URLSearchParams({
                        username,
                        password
                    })
                }
            );

            if (response.ok) {
                navigate("/admin", { replace: true });
            } else {
                setError("Login failed. Check your credentials.");
            }

        } catch {
            setError("Unable to connect to the server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            background: "#f5efe6"
        }}>
            <form onSubmit={handleLogin} style={{
                background: "white",
                padding: "40px",
                borderRadius: "12px",
                width: "320px",
                display: "grid",
                gap: "18px"
            }}>

                <h1 style={{ color: "#4e2e21" }}>
                    Viorra Café
                </h1>

                <h2>Administrator Login</h2>

                <label>Username</label>
                <input
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    autoComplete="username"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                />

                {error && (
                    <p style={{ color: "red" }}>{error}</p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        background: "#4e2e21",
                        color: "white",
                        padding: "12px",
                        border: "none",
                        cursor: "pointer"
                    }}
                >
                    {loading ? "Signing in..." : "Login"}
                </button>

                <Link to="/">Back to Website</Link>

            </form>
        </main>
    );
}

export default AdminLogin;
