import { useState } from "react";
import axios from "axios";

function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/products/add", {
        ...form,
        price: Number(form.price),
      });

      alert("Product Added Successfully!");

      setForm({
        name: "",
        price: "",
        category: "",
        image: "",
        description: "",
      });

      window.location.reload();
    } catch (err) {
      console.log(err);
      alert("Error adding product");
    }
  };

  return (
    <div className="card p-4 shadow">
      <h3>Add Product</h3>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-3"
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-3"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          required
        />

        <input
          className="form-control mb-3"
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          required
        />

        <textarea
          className="form-control mb-3"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        ></textarea>

        <button className="btn btn-primary w-100">
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;