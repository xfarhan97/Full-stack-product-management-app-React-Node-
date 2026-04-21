import { useEffect, useState } from "react";

const BASE_URL = "http://localhost:5000/products";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
  });

  // FETCH PRODUCTS
  useEffect(() => {
    fetch(BASE_URL)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      });
  }, []);

  // ADD PRODUCT
  const handleAdd = async (e) => {
    e.preventDefault();

    if (!form.name || !form.price || !form.image) {
      alert("Please fill all fields");
      return;
    }

    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const newProduct = await res.json();

    setProducts([...products, newProduct]);

    setForm({ name: "", price: "", image: "" });
    setShowForm(false);
  };

  // DELETE PRODUCT
  const handleDelete = async (id) => {
    await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });

    setProducts(products.filter((p) => p.id !== id));
  };

  // EDIT PRODUCT
  const handleEdit = (product) => {
    setEditId(product.id);
    setForm(product);
    setShowForm(true);
  };

  // UPDATE PRODUCT
  const handleUpdate = async (e) => {
    e.preventDefault();

    const res = await fetch(`${BASE_URL}/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const updated = await res.json();

    setProducts(
      products.map((p) => (p.id === editId ? updated : p))
    );

    setEditId(null);
    setForm({ name: "", price: "", image: "" });
    setShowForm(false);
  };

  // SEARCH FILTER
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">Products 🛒</h1>

      {/* TOP BAR */}
      <div className="top-bar">
        <button
          className="add-btn"
          onClick={() => setShowForm(!showForm)}
        >
          + Add New Product
        </button>

        <input
          className="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* FORM */}
      {showForm && (
        <form
          className="form"
          onSubmit={editId ? handleUpdate : handleAdd}
        >
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            placeholder="Price"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: e.target.value })
            }
          />

          <input
            placeholder="Image URL"
            value={form.image}
            onChange={(e) =>
              setForm({ ...form, image: e.target.value })
            }
          />

          <button type="submit">
            {editId ? "Update Product" : "Add Product"}
          </button>
        </form>
      )}

      {/* PRODUCT GRID */}
      <div className="grid">
        {filteredProducts.length === 0 ? (
          <h2>No products found</h2>
        ) : (
          filteredProducts.map((p) => (
            <div className="card" key={p.id}>
              <img src={p.image} alt={p.name} />

              <h3>{p.name}</h3>
              <p>${p.price}</p>

              <div className="buttons">
                <button
                  onClick={() => handleEdit(p)}
                  className="edit"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(p.id)}
                  className="delete"
                >
                  Delete
                </button>

                <button className="view">View</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;