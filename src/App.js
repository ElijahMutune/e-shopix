import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import AdminDashboard from "./pages/AdminDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import AddProduct from "./pages/AddProduct";
import AddCategory  from "./pages/AddCategory";
import GetUsers from "./components/GetUsers";
import Products from "./pages/Products";


function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Routes */}
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Default (fallback) dashboard */}

                {/* Role-Based Dashboards */}
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
                <Route path="/manager-dashboard" element={<ManagerDashboard />} />
                <Route path="/customer-dashboard" element={<CustomerDashboard />} />
                <Route path="/add-category" element={<AddCategory />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/users" element={<GetUsers/>}/>
                <Route path="/Products" element={<Products/>}/>

            </Routes>
        </BrowserRouter>
    );
}

export default App;
