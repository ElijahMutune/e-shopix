import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("http://localhost/api/get_products.php")
            .then(res => res.json())
            .then(data => setProducts(data));
    }, []);

    return (
        <div style={{display: "flex"}}>
            <Sidebar/>
            <div style={{marginLeft: "220px", padding: "20px"}}>
                <h1>Products</h1>

                <table border="1" cellPadding="10">
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>KES {p.price}</td>
                            <td>
                                <a href={`/edit-product/${p.id}`}>Edit</a> |
                                <a href={`http://localhost/api/delete_product.php?id=${p.id}`} style={{color:"red"}}>Delete</a>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

            </div>
        </div>
    );
}

export default Products;
