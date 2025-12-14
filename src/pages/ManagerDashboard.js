import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ManagerDashboard() {
    const nav = useNavigate();

    useEffect(() => {
        // Check login + role
        const loggedIn = localStorage.getItem("loggedIn");
        const role = localStorage.getItem("role");

        if (!loggedIn || role !== "manager") {
            nav("/");
        }
    }, [nav]);

    function logout() {
        localStorage.clear();
        nav("/");
    }

    return (
        <div style={styles.container}>
            <h1>Manager Dashboard</h1>

            <div style={styles.card}>
                <p>Welcome, Manager!</p>
                <p>Your job is to manage system operations.</p>
            </div>

            <button onClick={logout} style={styles.button}>
                Logout
            </button>
        </div>
    );
}

export default ManagerDashboard;

// --- Styling ---
const styles = {
    container: {
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial, sans-serif",
    },
    card: {
        margin: "20px auto",
        padding: "20px",
        width: "350px",
        background: "#f0f0f0",
        borderRadius: "8px",
        textAlign: "left",
    },
    button: {
        padding: "10px 20px",
        background: "crimson",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        marginTop: "20px",
    },
};
