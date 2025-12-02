import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const nav = useNavigate();

    // Redirect to login if user is not logged in
    useEffect(() => {
        const loggedIn = localStorage.getItem("loggedIn");
        if (!loggedIn) {
            nav("/");
        }
    }, []);

    function logout() {
        localStorage.removeItem("loggedIn");
        nav("/");
    }

    return (
        <div style={{ padding: "20px", textAlign: "center" }}>
            <h1>Welcome to the Dashboard!</h1>
            <p>You are successfully logged in.</p>
            <button onClick={logout} style={{ marginTop: "20px", padding: "10px 20px" }}>
                Logout
            </button>
        </div>
    );
}

export default Dashboard;
