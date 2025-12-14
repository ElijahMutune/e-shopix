import { useState } from "react";
import Sidebar from "../components/Sidebar";

function AddCategory() {
    const [name, setName] = useState("");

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

        if (data.status === "success") setName("");
    }

    return (
        <div style={{ display: "flex" }}>
            <Sidebar />

            <div style={{ marginLeft: "220px", padding: "20px" }}>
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
            </div>
        </div>
    );
}

export default AddCategory;
