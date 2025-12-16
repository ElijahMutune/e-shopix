import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function AddCategory() {
    const [name, setName] = useState("");
    const [categories, setCategories] = useState([]);
    const [editId, setEditId] = useState(null);
    const [editName, setEditName] = useState("");

    useEffect(() => {
        fetchCategories();
    }, []);

    async function fetchCategories() {
        const res = await fetch("http://localhost/api/get_categories.php");
        const data = await res.json();
        if (data.success) setCategories(data.categories);
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", name);

        const res = await fetch("http://localhost/api/add_category.php", {
            method: "POST",
            body: formData
        });

        const data = await res.json();
        alert(data.message);

        if (data.status === "success") {
            setName("");
            fetchCategories();
        }
    }

    async function updateCategory(id) {
        const formData = new FormData();
        formData.append("id", id);
        formData.append("name", editName);

        const res = await fetch("http://localhost/api/update_category.php", {
            method: "POST",
            body: formData
        });

        const data = await res.json();
        alert(data.message);

        setEditId(null);
        fetchCategories();
    }

    async function deleteCategory(id) {
        if (!window.confirm("Delete this category?")) return;

        const formData = new FormData();
        formData.append("id", id);

        const res = await fetch("http://localhost/api/delete_category.php", {
            method: "POST",
            body: formData
        });

        const data = await res.json();
        alert(data.message);
        fetchCategories();
    }

    return (
        <div style={{ display: "flex" }}>
            <Sidebar />

            <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
                <h2>Add Category</h2>

                <form onSubmit={handleSubmit}>
                    <input
                        placeholder="Category Name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                    />
                    <br /><br />
                    <button>Add Category</button>
                </form>

                <hr />

                <h3>Available Categories</h3>

                <table border="1" cellPadding="10" width="100%">
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>
                    {categories.map(cat => (
                        <tr key={cat.id}>
                            <td>{cat.id}</td>
                            <td>
                                {editId === cat.id ? (
                                    <input
                                        value={editName}
                                        onChange={e => setEditName(e.target.value)}
                                    />
                                ) : (
                                    cat.name
                                )}
                            </td>
                            <td>
                                {editId === cat.id ? (
                                    <>
                                        <button onClick={() => updateCategory(cat.id)}>
                                            Save
                                        </button>
                                        <button onClick={() => setEditId(null)}>
                                            Cancel
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            onClick={() => {
                                                setEditId(cat.id);
                                                setEditName(cat.name);
                                            }}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => deleteCategory(cat.id)}
                                            style={{ color: "red", marginLeft: "5px" }}
                                        >
                                            Delete
                                        </button>
                                    </>
                                )}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

            </div>
        </div>
    );
}

export default AddCategory;
