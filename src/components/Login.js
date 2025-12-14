import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const nav = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("http://localhost/api/login.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(form),
            });

            const data = await res.json();   // ✅ ALWAYS parse JSON
            console.log("Login Response:", data);

            if (data.status === "success") {

                // ✅ Save correct values from PHP
                localStorage.setItem("token", data.token);
                localStorage.setItem("role", data.role);
                localStorage.setItem("userid", data.userid);   // ✅ FIXED
                localStorage.setItem("name", data.name || "");

                alert("Login successful!");

                // ✅ Redirect by role
                if (data.role === "admin") {
                    nav("/admin-dashboard");
                }
                else if (data.role === "manager") {
                    nav("/manager-dashboard");
                }
                else {
                    nav("/customer-dashboard");
                }

            } else {
                alert(data.message);
            }

        } catch (error) {
            console.error("Fetch Error:", error);
            alert("Failed to connect to server");
        }

        setLoading(false);
    };


    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>

                <input
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    style={{ marginBottom: "10px", padding: "8px", width: "250px" }}
                    required
                />
                <br />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    style={{ marginBottom: "10px", padding: "8px", width: "250px" }}
                    required
                />
                <br />

                <button type="submit" disabled={loading} style={{ padding: "10px 25px" }}>
                    {loading ? "Please wait..." : "Login"}
                </button>

                <p style={{ marginTop: "20px" }}>
                    Don't have an account? <a href="/register">Register here</a>
                </p>
            </form>
        </div>
    );
}

export default Login;
