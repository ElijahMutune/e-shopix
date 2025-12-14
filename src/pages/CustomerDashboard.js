import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ImageSlider from "../components/ImageSlider";


function CustomerDashboard() {
    const nav = useNavigate();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchProducts();
    }, []);

    async function fetchProducts() {
        try {
            const response = await fetch("http://localhost/api/products.php", {
                method: "GET",
                credentials: "include",
            });

            const data = await response.json();

            if (data.success) {
                setProducts(data.products);
            } else {
                setError("Failed to load products");
            }
        } catch (err) {
            setError("Server error: " + err.message);
        }

        setLoading(false);
    }

    function logout() {
        localStorage.clear();
        nav("/");
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <p>Welcome, dear!</p>
                <p>Explore our available products below.</p>
                <button onClick={logout} style={styles.button}>
                    Logout
                </button>

            </div>

            {loading && <p>Loading products...</p>}

            {error && <p style={{color: "red" }}>{error}</p>}

            <div style={styles.productGrid}>
                {products.map((product, index) => (
                    <div key={index} style={styles.productCard}>
                        <h3>{product.name}</h3>
                        <p><strong>Price:</strong> {product.price} KES</p>
                        <p><strong>Category:</strong> {product.type}</p>

                        {/* FIXED IMAGE SLIDER */}
                        <ImageSlider images={product.images || []} />
                    </div>
                ))}
            </div>

        </div>
    );
}

export default CustomerDashboard;

const styles = {
    container: {
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial, sans-serif",
    },

    card: {
        display: "flex",           // Arrange items horizontally
        justifyContent: "space-around", // Evenly space links
        alignItems: "center",      // Vertically center items
        position: "fixed",         // Stick to top
        top: 0,
        left: 0,
        width: "100%",             // Full width
        height: "60px",            // Standard nav height
        background: "#e8f5ff",     // Your preferred background
        borderBottom: "1px solid #b3daff", // Subtle bottom border
        padding: "0 20px",         // Horizontal padding
        zIndex: 1000,              // Keep it on top
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)", // Optional subtle shadow
    },

    productGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        padding: "20px",
        width: "90%",
        margin: "auto",
    },

    productCard: {
        border: "1px solid #ccc",
        padding: "15px",
        borderRadius: "10px",
        background: "#f9f9f9",
    },

    button: {
        padding: "10px 20px",
        background: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        marginTop: "10px",
        left: "100px",
    },
};
