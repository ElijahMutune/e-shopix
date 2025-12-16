import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [description, setDescription] = useState("");

    useEffect(() => {
        fetchProducts();
    }, []);

    async function fetchProducts() {
        const res = await fetch("http://localhost/api/admin_get_products.php");
        const data = await res.json();
        if (data.success) setProducts(data.products);
    }

    function openEditor(product) {
        setSelectedProduct(product);
        setDescription(product.description || "");
    }

    async function updateDescription() {
        const formData = new FormData();
        formData.append("id", selectedProduct.id);
        formData.append("description", description);

        const res = await fetch(
            "http://localhost/api/update_product_description.php",
            {
                method: "POST",
                body: formData
            }
        );

        const data = await res.json();
        alert(data.message);

        setSelectedProduct(null);
        fetchProducts();
    }

    return (
        <div style={{ display: "flex" }}>
            <Sidebar />

            <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
                <h2>Products</h2>

                <table border="1" cellPadding="10" width="100%">
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.price} KES</td>
                            <td>{p.category}</td>
                            <td>
                                <button onClick={() => openEditor(p)}>
                                    View / Edit
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

                {/* PRODUCT EDIT PANEL */}
                {selectedProduct && (
                    <div style={{
                        marginTop: "20px",
                        padding: "15px",
                        border: "1px solid #ccc"
                    }}>
                        <h3>{selectedProduct.name}</h3>

                        <label>Description</label><br/>
                        <textarea
                            rows="5"
                            style={{ width: "100%" }}
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                        />

                        <br/><br/>
                        <button onClick={updateDescription}>Save</button>
                        <button onClick={() => setSelectedProduct(null)}>
                            Cancel
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminProducts;
