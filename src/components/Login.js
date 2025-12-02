import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const nav = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const res = await fetch("http://localhost/api/login.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(form),
        });

        const data = await res.json();

        if (data.status === "success") {
            // ✅ Save login status
            localStorage.setItem("loggedIn", "true");

            alert("Login successful!");
            nav("/dashboard");
        } else {
            alert(data.message);
        }
    }

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    style={{marginBottom: "10px", padding: "8px"}}
                />
                <br/>
                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    style={{marginBottom: "10px", padding: "8px"}}
                />
                <br/>
                <button type="submit" style={{padding: "10px 20px"}}>Login</button>
                <p>
                    Don't have an account? <a href="/register">Register here</a>
                </p>

            </form>
        </div>
    );
}

export default Login;
