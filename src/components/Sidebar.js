import { Link } from "react-router-dom";

function Sidebar() {
    return (
        <div style={{
            width: "200px",
            height: "100vh",
            background: "#222",
            color: "white",
            padding: "20px",
            position: "fixed"
        }}>
            <h3>Admin Panel</h3>
            <hr/>

            <Link to="/admin-dashboard" style={{color: "white"}}>Dashboard</Link><br/><br/>
            <Link to="/add-category" style={{color: "white"}}>Add Category</Link><br/><br/>
            <Link to="/products" style={{color: "white"}}>Products</Link><br/><br/>
            <Link to="/add-product" style={{color: "white"}}>Add Product</Link><br/><br/>
            <Link to="/users" style={{ color: "white" }}>Users</Link><br/><br/>

            <button onClick={() => {
                localStorage.removeItem("adminLoggedIn");
                window.location.href = "/";
            }}>
                Logout
            </button>
        </div>
    );
}

export default Sidebar;
