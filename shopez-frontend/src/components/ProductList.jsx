import { useEffect, useState } from "react";
import axios from "axios";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  const updateProduct = async (product) => {
    const name = prompt("Enter Product Name", product.name);
    const price = prompt("Enter Price", product.price);

    if (!name || !price) return;

    try {
      await axios.put(`http://localhost:5000/api/products/${product._id}`, {
        ...product,
        name,
        price: Number(price),
      });

      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2 className="mb-3">Products</h2>

      <input
        className="form-control mb-4"
        placeholder="🔍 Search Product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row">
        {products
          .filter((p) =>
            p.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((product) => (
            <div className="col-md-4 mb-4" key={product._id}>
              <div className="card h-100 shadow">

                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                />

                <div className="card-body">

                  <span className="badge bg-primary mb-2">
                    {product.category}
                  </span>

                  <h4>{product.name}</h4>

                  <h5 className="text-success">
                    ₹{product.price}
                  </h5>

                  <p>{product.description}</p>

                  <button
                    className="btn btn-warning me-2"
                    onClick={() => updateProduct(product)}
                  >
                    Update
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => deleteProduct(product._id)}
                  >
                    Delete
                  </button>

                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default ProductList;