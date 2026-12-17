import { useEffect, useState } from "react";

function AdminProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("http://localhost:8080/api/products")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }
                return response.json();
            })
            .then((data) => setProducts(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="admin-products">

            <h1>Product Management</h1>
            <p>Manage your café menu, prices and availability.</p>

            <div className="admin-panel"
                 style={{ marginTop: "25px" }}>

                <div className="admin-panel-header">
                    <h2>All Products ({products.length})</h2>
                    <button className="admin-btn" disabled>
                        + Add Product
                    </button>
                </div>

                {loading && <p>Loading products...</p>}
                {error && <p style={{ color: "red" }}>{error}</p>}

                {!loading && !error && (
                    <table className="admin-table">
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Image</th>
                            <th>Product Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Availability</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td>{product.id}</td>

                                <td>
                                    <img
                                        src={product.imageUrl}
                                        alt={product.name}
                                        className="admin-product-image"
                                    />
                                </td>

                                <td>{product.name}</td>
                                <td>{product.category}</td>
                                <td>₹{product.price}</td>

                                <td>
                    <span className={
                              product.available
                                  ? "admin-status available"
                                  : "admin-status unavailable"
                          }>
                      {product.available
                          ? "Available"
                          : "Unavailable"}
                    </span>
                                </td>

                                <td>
                                    <button className="admin-btn" disabled>
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {products.length === 0 && (
                            <tr>
                                <td colSpan={7}>No products found.</td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                )}

            </div>
        </div>
    );
}

export default AdminProducts;