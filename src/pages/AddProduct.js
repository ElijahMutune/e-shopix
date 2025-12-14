import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function AddProduct() {
    const [form, setForm] = useState({
        name: "",
        price: "",
        color: "",
        size: "",
        category_id: "",
        stock: ""
    });

    const [images, setImages] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loadingCats, setLoadingCats] = useState(true);

    // 🔹 LOAD CATEGORIES FROM SERVER
    useEffect(() => {
        fetch("http://localhost/api/get_categories.php")
            .then(res => res.json())
            .then(data => {
                if (data.success === true) {
                    setCategories(data.categories);
                }
                setLoadingCats(false);
            })

    .catch(() => setLoadingCats(false));
    }, []);

    // 🔹 HANDLE TEXT INPUTS
    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    // 🔹 HANDLE MULTIPLE IMAGES
    function handleImageChange(e) {
        setImages([...e.target.files]);
    }

    // 🔹 SUBMIT FORM
    async function handleSubmit(e) {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", form.name);
        formData.append("price", form.price);
        formData.append("color", form.color);
        formData.append("size", form.size);
        formData.append("category_id", form.category_id);
        formData.append("stock", form.stock);

        images.forEach(img => {
            formData.append("images[]", img);
        });

        try {
            const res = await fetch("http://localhost/api/add_product.php", {
                method: "POST",
                body: formData
            });

            const data = await res.json();
            alert(data.message);

            if (data.status === "success") {
                setForm({
                    name: "",
                    price: "",
                    color: "",
                    size: "",
                    category_id: "",
                    stock: ""
                });
                setImages([]);
            }

        } catch (err) {
            alert("Upload failed");
        }
    }

    return (
        <div style={{ display: "flex" }}>
            <Sidebar />

            <div style={{ marginLeft: "220px", padding: "20px", width: "100%" }}>
                <h1>Add Product</h1>

                <form onSubmit={handleSubmit} encType="multipart/form-data">

                    <input
                        name="name"
                        placeholder="Product Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    /><br /><br />

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={form.price}
                        onChange={handleChange}
                        required
                    /><br /><br />

                    <input
                        name="color"
                        placeholder="Color"
                        value={form.color}
                        onChange={handleChange}
                    /><br /><br />

                    <input
                        name="size"
                        placeholder="Size"
                        value={form.size}
                        onChange={handleChange}
                    /><br /><br />

                    {/* 🔹 CATEGORY FROM DATABASE */}
                    <select
                        name="category_id"
                        value={form.category_id}
                        onChange={handleChange}
                        required
                        disabled={loadingCats}
                    >
                        <option value="">
                            {loadingCats ? "Loading categories..." : "Select Category"}
                        </option>

                        {categories.map(cat => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                    <br /><br />

                    <input
                        type="number"
                        name="stock"
                        placeholder="Stock Quantity"
                        value={form.stock}
                        onChange={handleChange}
                        required
                    /><br /><br />

                    {/* 🔹 MULTIPLE IMAGE UPLOAD */}
                    <label>Upload Images:</label><br />
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageChange}
                        required
                    />
                    <br /><br />

                    {/* 🔹 IMAGE PREVIEW */}
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                        {images.map((img, i) => (
                            <img
                                key={i}
                                src={URL.createObjectURL(img)}
                                alt="preview"
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    objectFit: "cover",
                                    borderRadius: "6px",
                                    border: "1px solid #ccc"
                                }}
                            />
                        ))}
                    </div>
                    <br />

                    <button type="submit">Add Product</button>
                </form>
            </div>
        </div>
    );
}

export default AddProduct;
